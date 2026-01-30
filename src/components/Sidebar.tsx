'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Layers, Cpu, Database, ChevronDown, Sliders } from 'lucide-react';
import { FoundrySettings } from '@/hooks/useFoundry';

interface SidebarProps {
  settings: FoundrySettings;
  setSettings: (s: FoundrySettings) => void;
  disabled: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ settings, setSettings, disabled }) => {
  return (
    <aside className="w-80 border-r border-border-subtle bg-black/40 backdrop-blur-xl h-screen flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
          <Layers size={18} className="text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Foundry Pro</h1>
      </div>

      <div className="space-y-8">
        <div>
          <div className="flex items-center gap-2 mb-4 text-xs font-medium text-zinc-500 uppercase tracking-widest">
            <Sliders size={14} />
            <span>Dimensions</span>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <label className="text-zinc-400">Tile Size</label>
                <span className="text-blue-400 font-mono">{settings.tileSize}px</span>
              </div>
              <input
                type="range"
                min="128"
                max="1024"
                step="64"
                value={settings.tileSize}
                onChange={(e) => setSettings({ ...settings, tileSize: parseInt(e.target.value) })}
                disabled={disabled}
                className="w-full accent-blue-600 bg-zinc-800 rounded-lg appearance-none h-1.5"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <label className="text-zinc-400">Overlap</label>
                <span className="text-blue-400 font-mono">{settings.overlap}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="128"
                step="8"
                value={settings.overlap}
                onChange={(e) => setSettings({ ...settings, overlap: parseInt(e.target.value) })}
                disabled={disabled}
                className="w-full accent-blue-600 bg-zinc-800 rounded-lg appearance-none h-1.5"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4 text-xs font-medium text-zinc-500 uppercase tracking-widest">
            <Cpu size={14} />
            <span>Processing</span>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-zinc-400">AI Model</label>
              <div className="relative">
                <select
                  value={settings.aiModel}
                  onChange={(e) => setSettings({ ...settings, aiModel: e.target.value })}
                  disabled={disabled}
                  className="w-full bg-zinc-900 border border-border-subtle rounded-lg px-4 py-2 text-sm appearance-none focus:outline-none focus:border-blue-500/50 transition-colors"
                >
                  <option>Nano Banana v2</option>
                  <option>Teto Ultra</option>
                  <option>Foundry XL</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-3 text-zinc-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Vector Engine</label>
              <div className="relative">
                <select
                  value={settings.vectorEngine}
                  onChange={(e) => setSettings({ ...settings, vectorEngine: e.target.value })}
                  disabled={disabled}
                  className="w-full bg-zinc-900 border border-border-subtle rounded-lg px-4 py-2 text-sm appearance-none focus:outline-none focus:border-blue-500/50 transition-colors"
                >
                  <option>Stitch-X Pro</option>
                  <option>Legacy V8</option>
                  <option>Hybrid Flow</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-3 text-zinc-500 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-8 border-t border-border-subtle">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50 border border-border-subtle">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-xs">
            JD
          </div>
          <div>
            <div className="text-sm font-medium">John Doe</div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-tight">Pro License</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
