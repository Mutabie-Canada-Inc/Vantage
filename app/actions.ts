'use server'

import { z } from 'zod';
import { headers } from 'next/headers';

// Rate limiting simulation (In-memory)
// NOTE: In a real production environment with serverless functions, 
// in-memory caching is not reliable across multiple lambda instances. 
// For scalable production, usage of Redis (e.g., Upstash, Redis Cloud) is recommended.
// This implementation uses a Token Bucket algorithm approximation.
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5;
const ipRequests = new Map<string, { count: number; expires: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = ipRequests.get(ip);
  
  if (!record) {
      ipRequests.set(ip, { count: 1, expires: now + RATE_LIMIT_WINDOW });
      return true;
  }
  
  if (now > record.expires) {
    record.count = 1;
    record.expires = now + RATE_LIMIT_WINDOW;
    ipRequests.set(ip, record);
    return true;
  }
  
  if (record.count >= MAX_REQUESTS) {
    return false;
  }
  
  record.count++;
  ipRequests.set(ip, record);
  return true;
}

const AddressSchema = z.string().min(1).max(200);

export async function geocodeAddress(address: string) {
  // 1. Input Validation (Injection Prevention)
  // We use Zod to ensure the input is a string within safe length limits.
  // This prevents extremely long payloads and basic injection attempts.
  const result = AddressSchema.safeParse(address);
  if (!result.success) {
    return { error: "Invalid address. Please enter 1-200 characters." };
  }

  // 2. Rate Limiting (DDOS Protection)
  try {
     const h = await headers();
     const ip = h.get('x-forwarded-for') || 'unknown';
     // In local dev, IP might be ::1, allow it but limit it
     if (!checkRateLimit(ip)) {
        return { error: "Rate limit exceeded. Please wait a moment." };
     }
  } catch (e) {
     // Fallback if headers fail provided
     console.error("Header check failed", e);
  }

  // 3. External API Call
  try {
    // Using OpenStreetMap Nominatim API
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(result.data)}`, {
      headers: {
        'User-Agent': 'VantageGeocoder/1.0 (demo-project)' // Required by OpenStreetMap Nominatim policy
      }
    });

    if (!response.ok) {
        return { error: "External service unavailable." };
    }

    const data = await response.json();
    
    // 4. Output Sanitization (XSS) - Not strictly needed as JSON is parsed, but good to be careful
    if (Array.isArray(data) && data.length > 0) {
      return { 
        lat: data[0].lat, 
        lon: data[0].lon, 
        display_name: data[0].display_name,
        type: data[0].type
      };
    }
    return { error: "Address not found in the known universe." };
  } catch (err) {
    console.error(err);
    return { error: "Internal system error." };
  }
}
