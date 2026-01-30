'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { UploadZone } from '@/components/UploadZone';
import { TileProcessor } from '@/components/TileProcessor';
import { LiveConsole } from '@/components/LiveConsole';
import { useFoundry, FoundrySettings } from '@/hooks/useFoundry';
import { Play, RotateCcw, Box, ArrowRight, Activity } from 'lucide-react';

export default function Home() {
  const [settings, setSettings] = useState<FoundrySettings>({
    tileSize: 512,
    overlap: 32,
    aiModel: 'Nano Banana v2',
    vectorEngine: 'Stitch-X Pro'
  });

  const { status, logs, progress, processedTiles, startPipeline, reset } = useFoundry();
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = (f: File) => {
    setFile(f);
  };

  const isIdle = status === 'Idle';
  const isComplete = status === 'Complete';
  const isRunning = !isIdle && !isComplete;

  return (
    <div className="flex h-screen bg-background overflow-hidden selection:bg-blue-500/30">
      <Sidebar settings={settings} setSettings={setSettings} disabled={isRunning} />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-border-subtle flex items-center justify-between px-8 bg-black/20 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity size={16} className={isRunning ? 'text-blue-500 animate-pulse' : 'text-zinc-600'} />
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Pipeline Status</span>
            </div>
            <div className="h-4 w-[1px] bg-zinc-800" />
            <div className="flex items-center gap-3">
              <span className={`text-sm font-medium transition-colors ${isRunning ? 'text-blue-400' : isComplete ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {status}
              </span>
              {isRunning && (
                <div className="w-32 h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-500" 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isComplete ? (
              <button
                onClick={() => file && startPipeline(settings, file)}
                disabled={!file || isRunning}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  file && !isRunning
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]'
                    : 'bg-zinc-900 text-zinc-500 cursor-not-allowed'
                }`}
              >
                <Play size={14} fill="currentColor" />
                <span>Initialize Pipeline</span>
              </button>
            ) : (
              <button
                onClick={() => { setFile(null); reset(); }}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-zinc-800 hover:bg-zinc-700 text-white transition-all"
              >
                <RotateCcw size={14} />
                <span>Reset Project</span>
              </button>
            )}
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-10 flex flex-col gap-10 scrollbar-hide">
          <AnimatePresence mode="wait">
            {!file ? (
              <div className="flex-1 flex items-center justify-center">
                <UploadZone onUpload={handleUpload} disabled={false} />
              </div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
              >
                <div className="space-y-10">
                  <div className="glass-card rounded-2xl p-8 border border-border-subtle overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-4">
                      <Box size={40} className="text-zinc-800 group-hover:text-zinc-700 transition-colors" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Workspace Alpha</h2>
                    <p className="text-zinc-500 text-sm mb-6 max-w-sm">
                      Distributed rendering active. High-precision vector stitching enabled via {settings.vectorEngine}.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        Layer 01: Master
                      </div>
                      <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        SVG-X Path
                      </div>
                    </div>
                  </div>

                  <TileProcessor processedTiles={processedTiles} status={status} />
                </div>

                <div className="space-y-10 lg:sticky lg:top-0">
                   {isComplete && resultUrl ? (
                     <div className="glass-card rounded-2xl p-8 border border-emerald-500/30 bg-emerald-500/5">
                        <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6">Final Master SVG</h3>
                        <div className="aspect-[3/4] bg-white rounded-xl overflow-hidden mb-6 flex items-center justify-center p-4 border border-zinc-200 shadow-inner">
                           <img src={resultUrl} alt="Vector Result" className="max-w-full max-h-full object-contain" />
                        </div>
                        <a 
                          href={resultUrl} 
                          download="vector_master.svg"
                          className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg"
                        >
                          Download Vector Master
                        </a>
                     </div>
                   ) : (
                     <div className="glass-card rounded-2xl p-8 border border-border-subtle">
                        <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-6">Engine Summary</h3>
                        <div className="space-y-4">
                          {[
                            { label: 'Neural Resolution', value: '4x Super-Sampling' },
                            { label: 'Symmetry Lock', value: 'Enabled' },
                            { label: 'Edge Refinement', value: 'Deep Flow v4' },
                            { label: 'Pipeline Auth', value: 'Verified (SHA-256)' }
                          ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-2 border-b border-zinc-900 last:border-0">
                              <span className="text-sm text-zinc-400">{item.label}</span>
                              <span className="text-sm font-mono text-zinc-300">{item.value}</span>
                            </div>
                          ))}
                        </div>
                     </div>
                   )}

                   <div className="flex items-center justify-center p-8 rounded-2xl border border-dashed border-zinc-800">
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-900 mb-4">
                          <ArrowRight size={20} className="text-zinc-600" />
                        </div>
                        <p className="text-sm text-zinc-500 italic">Advanced settings available in global config.</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Console at bottom */}
        <div className="p-8 pt-0">
          <LiveConsole logs={logs} />
        </div>
      </main>
    </div>
  );
}
