import { useState, useCallback, useEffect, useRef } from 'react';

export type FoundryStatus = 'Idle' | 'Slicing' | 'Processing' | 'Stitching' | 'Complete';

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface FoundrySettings {
  tileSize: number;
  overlap: number;
  aiModel: string;
  vectorEngine: string;
}

export const useFoundry = () => {
  const [status, setStatus] = useState<FoundryStatus>('Idle');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [processedTiles, setProcessedTiles] = useState<number[]>([]);
  
  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev, { timestamp, message, type }].slice(-100));
  }, []);

  const startPipeline = useCallback(async (settings: FoundrySettings) => {
    setStatus('Slicing');
    addLog('Teto: Initializing slice...', 'info');
    setProgress(10);
    
    await new Promise(r => setTimeout(r, 1500));
    addLog(`Teto: Slicing complete. Target size: ${settings.tileSize}px`, 'success');
    
    setStatus('Processing');
    setProgress(20);
    
    const tileCount = 12;
    for (let i = 0; i < tileCount; i++) {
      addLog(`Teto: Redrawing tile_${Math.floor(i/3)}_${i%3} via ${settings.aiModel}...`, 'info');
      setProcessedTiles(prev => [...prev, i]);
      setProgress(20 + ((i + 1) / tileCount) * 60);
      await new Promise(r => setTimeout(r, 800));
    }
    
    setStatus('Stitching');
    addLog('Teto: Reassembling tiles using Nano Banana...', 'info');
    await new Promise(r => setTimeout(r, 2000));
    
    setStatus('Complete');
    setProgress(100);
    addLog('Foundry Pro: Pipeline completed successfully.', 'success');
  }, [addLog]);

  const reset = useCallback(() => {
    setStatus('Idle');
    setLogs([]);
    setProgress(0);
    setProcessedTiles([]);
  }, []);

  return {
    status,
    logs,
    progress,
    processedTiles,
    startPipeline,
    reset
  };
};
