'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check } from 'lucide-react';

interface TileProcessorProps {
  processedTiles: number[];
  status: string;
}

export const TileProcessor: React.FC<TileProcessorProps> = ({ processedTiles, status }) => {
  const totalTiles = 12;
  const tiles = Array.from({ length: totalTiles });

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-widest">Tile Pipeline</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-500">
            {processedTiles.length} / {totalTiles} TILES
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {tiles.map((_, i) => {
          const isProcessed = processedTiles.includes(i);
          const isProcessing = status === 'Processing' && i === processedTiles.length;
          
          return (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`aspect-square rounded-xl border relative overflow-hidden transition-all duration-500 ${
                isProcessed 
                  ? 'border-emerald-500/30 bg-emerald-500/5' 
                  : isProcessing 
                    ? 'border-blue-500/50 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                    : 'border-border-subtle bg-zinc-900/40'
              }`}
            >
              {isProcessed ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Check size={18} className="text-emerald-500" />
                </motion.div>
              ) : isProcessing ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 size={18} className="text-blue-500 animate-spin" />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] font-mono text-zinc-700">TILE_{Math.floor(i/3)}_{i%3}</span>
                </div>
              )}
              
              {isProcessing && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
