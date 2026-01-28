'use client'

import { useState } from 'react';
import { geocodeAddress } from './actions';
import { Rocket, MapPin, AlertCircle, Loader2, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        const res = await geocodeAddress(query);

        setLoading(false);
        if (res.error) {
            setError(res.error);
        } else {
            setResult(res);
        }
    }

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10 font-sans">
            {/* Header */}
            <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
                <h1 className="text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent mb-4 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)] select-none">
                    STARDUST
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide">
                    Universal Coordinate Locator
                </p>
            </div>

            {/* Search Form */}
            <div className="w-full max-w-xl mb-12 relative z-20">
                <form onSubmit={handleSearch} className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative flex items-center bg-card/80 backdrop-blur border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                        <MapPin className="ml-4 text-primary h-6 w-6 shrink-0" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Enter planetary address..."
                            className="w-full bg-transparent p-4 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="p-4 bg-primary/10 hover:bg-primary/20 text-primary transition-colors disabled:opacity-50 border-l border-white/5"
                        >
                            {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Rocket className="h-6 w-6" />}
                        </button>
                    </div>
                </form>
                {error && (
                    <div className="mt-4 p-4 bg-red-950/50 border border-red-500/50 rounded-lg flex items-center text-red-200 animate-in fade-in slide-in-from-top-2 backdrop-blur-md">
                        <AlertCircle className="h-5 w-5 mr-2 shrink-0" />
                        {error}
                    </div>
                )}
            </div>

            {/* Results */}
            {result && (
                <div className="w-full max-w-2xl bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl animate-in zoom-in-95 duration-500">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h2 className="text-xs font-bold text-accent tracking-[0.2em] uppercase mb-2">Coordinates Locked</h2>
                            <div className="text-5xl font-mono text-white mb-6 tracking-tighter shadow-black drop-shadow-sm">
                                <div className="flex justify-between items-baseline mb-2">
                                    <span className="text-base text-muted-foreground font-sans tracking-normal">LAT</span>
                                    <span className="text-primary">{parseFloat(result.lat).toFixed(4)}°</span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-base text-muted-foreground font-sans tracking-normal">LON</span>
                                    <span className="text-secondary">{parseFloat(result.lon).toFixed(4)}°</span>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm text-muted-foreground border-t border-white/5 pt-4">
                                <div className="flex items-start gap-2">
                                    <Globe className="h-4 w-4 mt-1 text-primary shrink-0" />
                                    <span className="break-words line-clamp-2">{result.display_name}</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual Decor */}
                        <div className="h-48 rounded-xl bg-black/50 border border-white/5 relative overflow-hidden flex items-center justify-center group cursor-pointer select-none">
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>

                            {/* Radar Scan Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-[10px] w-full animate-[scan_3s_linear_infinite]"></div>

                            <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center relative shadow-[0_0_50px_rgba(14,165,233,0.2)] animate-[spin_20s_linear_infinite]">
                                <div className="w-24 h-24 rounded-full border border-secondary/30 border-dashed"></div>
                                <div className="absolute inset-0 border-t-2 border-accent/80 rounded-full animate-[spin_3s_cubic-bezier(0.5,0,0.5,1)_infinite]"></div>
                                <div className="absolute inset-2 border-b-2 border-primary/50 rounded-full animate-[spin_5s_linear_infinite_reverse]"></div>
                            </div>
                            <div className="absolute bottom-3 right-3 text-[10px] text-primary/50 font-mono">
                                TARGET ACQUIRED
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <footer className="absolute bottom-4 text-center text-[10px] tracking-widest text-muted-foreground/30 w-full uppercase">
                Stardust Geocoder System // v1.0.0 // {new Date().getFullYear()}
            </footer>

            <style jsx global>{`
          @keyframes scan {
            0% { top: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
          }
        `}</style>
        </main>
    );
}
