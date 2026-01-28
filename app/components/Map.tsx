'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default marker icon in Next.js
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Component to handle map center updates
function MapUpdater({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, 13, { duration: 2 });
    }, [center, map]);
    return null;
}

export default function MapComponent({ lat, lon, label }: { lat?: number, lon?: number, label?: string }) {
    // Default to a world view or a specific cool location if no result
    // Cape Canaveral: 28.3922, -80.6077
    const defaultCenter: [number, number] = [28.3922, -80.6077];
    const position: [number, number] = (lat && lon) ? [lat, lon] : defaultCenter;
    const zoom = (lat && lon) ? 13 : 4;

    return (
        <div className="h-full w-full z-0 relative">
            <MapContainer
                center={position}
                zoom={zoom}
                scrollWheelZoom={true}
                className="h-full w-full bg-zinc-950"
                zoomControl={false}
            >
                {/* CartoDB Dark Matter Tiles - Free, dark theme perfect for aerospace aesthetic */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {lat && lon && (
                    <>
                        <Marker position={position} icon={icon}>
                            <Popup className="font-mono text-xs">
                                {label || "Target Location"}
                            </Popup>
                        </Marker>
                        <MapUpdater center={position} />
                    </>
                )}

                {/* Visual Overlays for "Satellite" feel */}
                <div className="absolute top-4 left-4 z-[400] pointer-events-none">
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500 bg-black/50 backdrop-blur-sm px-2 py-1 rounded border border-white/10">
                        Map View // {lat && lon ? "LOCKED" : "IDLE"}
                    </div>
                </div>
            </MapContainer>

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-[400] bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
        </div>
    );
}
