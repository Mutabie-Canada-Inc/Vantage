'use client';

import { useState } from 'react';
import { geocodeAddress } from './actions';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
    Scan,
    MapPin,
    Crosshair,
    Orbit,
    Activity,
    Maximize2,
    Terminal,
    ArrowRight,
    Database,
    Copy,
    Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

// --- Components ---

// BentoCard: A reusable grid item component implementing the "Bento Grid" design system.
// - Supports optional titles, icons, and header actions.
// - Uses relative positioning for corner accents.
function BentoCard({
    children,
    className,
    title,
    icon: Icon,
    headerAction
}: {
    children: React.ReactNode;
    className?: string;
    title?: string;
    icon?: React.ElementType;
    headerAction?: React.ReactNode;
}) {
    return (
        <div className={cn(
            "group relative flex flex-col overflow-hidden rounded-md border border-white/5 bg-zinc-900/50 backdrop-blur-xl transition-all hover:border-white/10",
            className
        )}>
            {/* Corner accents: Visual flair for the 'technical' aesthetic */}
            <div className="absolute left-0 top-0 h-2 w-2 border-l border-t border-white/10" />
            <div className="absolute right-0 top-0 h-2 w-2 border-r border-t border-white/10" />
            <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/10" />
            <div className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-white/10" />

            {(title || Icon) && (
                <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                    <div className="flex items-center gap-2">
                        {Icon && <Icon className="h-4 w-4 text-orange-500" />}
                        {title && <h3 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">{title}</h3>}
                    </div>
                    {headerAction}
                </div>
            )}
            <div className="flex-1 p-0">
                {children}
            </div>
        </div>
    );
}

function OrbitAnimation() {
    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent_70%)]" />

            {/* Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

            {/* Rotating Rings */}
            {[1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full border border-white/5"
                    style={{
                        width: `${i * 120}px`,
                        height: `${i * 120}px`,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                />
            ))}

            {/* Center "Debris" Clearing Animation */}
            <motion.div
                className="absolute h-40 w-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute left-1/2 top-1/2 h-0.5 w-1/2 origin-left bg-gradient-to-r from-orange-500/0 via-orange-500/50 to-orange-500/0"
                        style={{ rotate: i * 60 }}
                        animate={{
                            width: ["0%", "50%", "0%"],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </motion.div>

            <div className="relative z-10 flex flex-col items-center gap-2">
                <Activity className="h-8 w-8 text-orange-500" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-orange-500">SYSTEM ACTIVE</span>
            </div>
        </div>
    );
}

function StatsRow({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex items-center justify-between border-b border-white/5 py-2 last:border-0 hover:bg-white/5 px-4 transition-colors duration-75">
            <span className="text-xs text-zinc-500">{label}</span>
            <span className="font-mono text-sm text-zinc-200">{value}</span>
        </div>
    );
}

export default function Page() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);
    const [placeholder, setPlaceholder] = useState('ENTER TARGET ADDRESS');

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setPlaceholder('ENTER ADDRESS');
            } else {
                setPlaceholder('ENTER TARGET ADDRESS');
            }
        };

        // Initial check
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleCopy = async () => {
        if (!result) return;
        const text = `${parseFloat(result.lat).toFixed(6)}, ${parseFloat(result.lon).toFixed(6)}`;

        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                // Fallback for mobile/older browsers/non-secure contexts
                const textArea = document.createElement("textarea");
                textArea.value = text;

                // Ensure it doesn't break layout
                textArea.style.position = "fixed";
                textArea.style.left = "-9999px";
                textArea.style.top = "0";

                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();

                try {
                    document.execCommand('copy');
                } catch (err) {
                    console.error('Fallback copy failed', err);
                }

                document.body.removeChild(textArea);
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    // Lazy load Map to avoid SSR issues with Leaflet
    const Map = React.useMemo(() => dynamic(
        () => import('@/app/components/Map'),
        {
            loading: () => <div className="h-full w-full bg-zinc-950 flex items-center justify-center text-zinc-800 animate-pulse">Initializing Global Grid...</div>,
            ssr: false
        }
    ), []);

    // Handle Search
    // Handle Search: Triggers the server action 'geocodeAddress'
    // - Resets previous errors and results before fetching.
    // - Toggles 'loading' state to disable the button during transit.
    async function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        // Call the Server Action (defined in actions.ts)
        const res = await geocodeAddress(query);

        setLoading(false);
        if (res.error) {
            setError(res.error);
        } else {
            setResult(res);
        }
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans overflow-x-hidden">

            {/* Top Navigation Bar (Z-Pattern Start) */}
            <header className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center bg-white/5">
                        <Orbit className="h-4 w-4 text-orange-500" />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold tracking-widest uppercase text-white">Vantage</h1>
                        <p className="text-[10px] text-zinc-500 tracking-wider">ORBITAL COMMAND</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href="https://mutabie.ca"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors duration-75 rounded-md"
                    >
                        <span className="hidden sm:inline">Learn More</span>
                        <span className="sm:hidden">More</span>
                        <ArrowRight className="h-3 w-3" />
                    </a>
                </div>
            </header>

            {/* Main Grid Layout */}
            <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 grid-rows-[auto_auto_auto] gap-4">

                {/* 1. Hero / Search Module (Left Large) */}
                <BentoCard
                    className="col-span-1 md:col-span-4 md:row-span-2 min-h-[280px] md:min-h-[400px]"
                    title="Target Acquisition"
                    icon={Crosshair}
                >
                    <div className="flex flex-col h-full p-6">
                        <div className="mb-8">
                            <h2 className="text-3xl font-light tracking-tight text-white mb-2">
                                Locate any <br />
                                <span className="text-zinc-500">global asset.</span>
                            </h2>
                            <p className="text-sm text-zinc-500 leading-relaxed max-w-[90%]">
                                Precision geocoding capable of resolving human-readable addresses into decimal degree coordinates with sub-meter accuracy.
                            </p>
                        </div>

                        <form onSubmit={handleSearch} className="relative mt-auto">
                            <div className="group relative">
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder={placeholder}
                                    className="w-full bg-zinc-950/50 border border-white/10 p-4 pl-12 text-sm font-mono text-white placeholder:text-zinc-700 outline-none focus:border-orange-500/50 transition-colors duration-200 rounded-md"
                                />
                                <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-orange-500 transition-colors" />

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="absolute right-2 top-2 bottom-2 px-4 bg-white text-black font-semibold text-xs tracking-wider uppercase disabled:opacity-50 hover:bg-zinc-200 transition-colors duration-75 rounded-sm"
                                >
                                    {loading ? 'SCANNING' : 'LOCATE'}
                                </button>
                            </div>

                            {error && (
                                <div className="mt-4 flex items-center gap-2 text-xs text-red-400 font-mono bg-red-950/20 p-2 border border-red-900/50 rounded-md">
                                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                                    ERROR: {error}
                                </div>
                            )}
                        </form>
                    </div>
                </BentoCard>

                {/* 2. Visualization Core (Center Large - Animation) */}
                {/* 2. Map Visualization Core (Center Large) */}
                <BentoCard
                    className="col-span-1 md:col-span-5 md:row-span-2 min-h-[280px] md:min-h-[400px] relative group p-0"
                    headerAction={
                        <div className="flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-[pulse_2s_infinite]" />
                            <div className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                        </div>
                    }
                >
                    <Map
                        lat={result ? parseFloat(result.lat) : undefined}
                        lon={result ? parseFloat(result.lon) : undefined}
                        label={result?.display_name}
                    />
                </BentoCard>

                {/* 3. Data Output (Right Vertical) */}
                <BentoCard
                    className="col-span-1 md:col-span-3 md:row-span-3 min-h-[280px] md:min-h-0"
                    title="Telemetry Data"
                    icon={Database}
                >
                    <div className="flex flex-col h-full">
                        {result ? (
                            <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="p-4 border-b border-white/5 bg-orange-500/5">
                                    <span className="text-[10px] text-orange-400 uppercase tracking-widest block mb-1">Status</span>
                                    <span className="text-xl font-bold text-white tracking-tight">LOCKED</span>
                                </div>

                                <div className="flex-1 overflow-y-auto">
                                    <StatsRow label="LATITUDE" value={parseFloat(result.lat).toFixed(6)} />
                                    <StatsRow label="LONGITUDE" value={parseFloat(result.lon).toFixed(6)} />
                                    <StatsRow label="CLASS" value={result.type.toUpperCase()} />

                                    <div className="p-4">
                                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-2">Raw Address</span>
                                        <p className="text-xs text-zinc-300 font-mono leading-relaxed border-l-2 border-orange-500/30 pl-3">
                                            {result.display_name}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 mt-auto border-t border-white/5">
                                    <button
                                        onClick={handleCopy}
                                        className="w-full py-2 bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold uppercase tracking-widest transition-colors duration-75 rounded-md shadow-[0_0_20px_-5px_rgba(249,115,22,0.4)] flex items-center justify-center gap-2"
                                    >
                                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        {copied ? 'COPIED' : 'COPY COORDINATES'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col h-full items-center justify-center p-8 text-zinc-600 gap-4">
                                <Scan className="h-12 w-12 opacity-20" />
                                <p className="text-xs text-center font-mono leading-relaxed max-w-[150px]">
                                    AWAITING INPUT STREAM...
                                </p>
                            </div>
                        )}
                    </div>
                </BentoCard>

                {/* 4. Bottom Info Tiles */}
                <BentoCard className="col-span-1 md:col-span-4 min-h-[150px] relative overflow-hidden" title="Network Status">
                    {/* Mini Orbit Animation for simplified view */}
                    <div className="absolute inset-0 opacity-50 pointer-events-none">
                        <OrbitAnimation />
                    </div>
                    <div className="relative z-10 p-4 flex flex-col items-start justify-end h-full">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                            <span className="text-xs font-mono text-white">ONLINE</span>
                        </div>
                        <span className="text-[10px] text-zinc-500">UPLINK STABLE</span>
                    </div>
                </BentoCard>

                <div className="col-span-1 md:col-span-5 flex items-center justify-center p-6 border border-white/5 rounded-md bg-zinc-900/20 backdrop-blur-sm">
                    <div className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] flex flex-col sm:flex-row gap-2 sm:gap-4 text-center sm:text-left items-center">
                        <span>EST. 2026</span>
                        <span className="hidden sm:inline">//</span>
                        <span>MUTABIE CANADA INC.</span>
                    </div>
                </div>

            </div>
        </main>
    );
}
