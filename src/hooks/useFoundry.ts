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
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  
  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [...prev, { timestamp, message, type }].slice(-100));
  }, []);

  const startPipeline = useCallback(async (settings: FoundrySettings, file: File) => {
    setStatus('Slicing');
    setLogs([]);
    setProcessedTiles([]);
    setProgress(0);

    const formData = new FormData();
    formData.append('image', file);
    formData.append('tileSize', settings.tileSize.toString());
    formData.append('overlap', settings.overlap.toString());
    formData.append('vectorEngine', settings.vectorEngine);

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(Boolean);

        for (const line of lines) {
          const data = JSON.parse(line);
          if (data.message === 'Complete') {
            setStatus('Complete');
            setProgress(100);
            setResultUrl(data.resultUrl);
            addLog('Foundry Pro: Pipeline completed successfully.', 'success');
          } else {
            addLog(data.message, data.type);
            // Increment progress for each log entry just for visual feedback
            setProgress(prev => Math.min(prev + 5, 95));
          }
        }
      }
    } catch (error: any) {
      addLog(`Error: ${error.message}`, 'error');
      setStatus('Idle');
    }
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
    resultUrl,
    startPipeline,
    reset
  };
};
