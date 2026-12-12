import { executeSnippet, formatError } from './execute';

type InboundMessage = { type: 'run'; code: string };

type OutboundMessage =
  | { type: 'stdout'; text: string }
  | { type: 'stderr'; text: string }
  | { type: 'done'; durationMs: number };

interface WorkerScope {
  onmessage: ((event: MessageEvent<InboundMessage>) => void) | null;
  postMessage: (message: OutboundMessage) => void;
  addEventListener: (type: string, listener: (event: unknown) => void) => void;
}

const scope = self as unknown as WorkerScope;

function post(stream: 'stdout' | 'stderr', text: string): void {
  scope.postMessage({ type: stream, text });
}

scope.addEventListener('unhandledrejection', (event) => {
  const reason = (event as { reason?: unknown }).reason;
  post('stderr', `Unhandled promise rejection: ${formatError(reason)}`);
});

scope.onmessage = (event) => {
  if (event.data?.type !== 'run') return;
  const { durationMs } = executeSnippet(event.data.code, post);
  scope.postMessage({ type: 'done', durationMs });
};
