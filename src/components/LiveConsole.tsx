'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Shield, Zap } from 'lucide-react';
import { LogEntry } from '@/hooks/useFoundry';

interface LiveConsoleProps {
  logs: LogEntry[];
}

export const LiveConsole: React.FC<LiveConsoleProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-64">
      <div className="bg-zinc-900/80 px-4 py-2 flex items-center justify-between border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-zinc-500" />
          <span className="text-xs font-medium text-zinc-400">Live Process Monitor</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Zap size={10} className="text-amber-500 fill-amber-500" />
            <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Engine: Hybrid</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield size={10} className="text-emerald-500 fill-emerald-500" />
            <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Secure Link</span>
          </div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="p-4 overflow-y-auto flex-1 font-mono text-[11px] space-y-1.5 scrollbar-hide"
      >
        <AnimatePresence initial={false}>
          {logs.length === 0 ? (
            <div className="text-zinc-700 italic">Waiting for process initiation...</div>
          ) : (
            logs.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start gap-3"
              >
                <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                <span className={`
                  ${log.type === 'success' ? 'text-emerald-400' : 
                    log.type === 'error' ? 'text-red-400' : 
                    log.type === 'warning' ? 'text-amber-400' : 
                    'text-zinc-300'}
                `}>
                  {log.message}
                </span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
