import { useCallback, useEffect, useRef, useState } from 'react';
import type { WorkerMessage } from './types';

export type RunStatus = 'idle' | 'running' | 'done' | 'timeout' | 'error';

export interface OutputLine {
  id: number;
  stream: 'stdout' | 'stderr' | 'system';
  text: string;
}

const TIMEOUT_MS = 3000;

export interface CodeRunner {
  output: OutputLine[];
  status: RunStatus;
  durationMs: number | null;
  run: (code: string) => void;
  stop: () => void;
  clear: () => void;
}

export function useCodeRunner(): CodeRunner {
  const [output, setOutput] = useState<OutputLine[]>([]);
  const [status, setStatus] = useState<RunStatus>('idle');
  const [durationMs, setDurationMs] = useState<number | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const lineIdRef = useRef(0);

  const clearTimers = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const append = useCallback((stream: OutputLine['stream'], text: string) => {
    setOutput((previous) => [
      ...previous,
      { id: lineIdRef.current++, stream, text },
    ]);
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
  }, [clearTimers]);

  const run = useCallback(
    (code: string) => {
      stop();
      setOutput([]);
      setDurationMs(null);
      setStatus('running');

      const worker = new Worker(new URL('./runner.worker.ts', import.meta.url), {
        type: 'module',
      });
      workerRef.current = worker;

      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const message = event.data;
        if (message.type === 'stdout' || message.type === 'stderr') {
          append(message.type, message.text);
          return;
        }
        if (message.type === 'done') {
          clearTimers();
          setDurationMs(message.durationMs);
          setStatus('done');
        }
      };

      worker.onerror = (event) => {
        append('stderr', event.message || 'Worker crashed while running your code.');
        clearTimers();
        setStatus('error');
      };

      worker.postMessage({ type: 'run', code });

      timeoutRef.current = window.setTimeout(() => {
        append('system', `Execution timed out after ${TIMEOUT_MS / 1000}s (possible infinite loop).`);
        setStatus('timeout');
        worker.terminate();
        workerRef.current = null;
      }, TIMEOUT_MS);
    },
    [append, clearTimers, stop],
  );

  const clear = useCallback(() => {
    setOutput([]);
    setStatus('idle');
    setDurationMs(null);
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, [clearTimers]);

  return { output, status, durationMs, run, stop, clear };
}
