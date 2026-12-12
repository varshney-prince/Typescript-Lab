import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { highlightCode } from '@/lib/highlight';
import { useResolvedTheme } from '@/hooks/useResolvedTheme';
import { cn } from '@/lib/utils';

export interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
  caption?: string;
}

export function CodeBlock({ code, language = 'ts', className, caption }: CodeBlockProps) {
  const mode = useResolvedTheme();
  const [html, setHtml] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setHtml(null);
    highlightCode(code, language, mode)
      .then((result) => {
        if (active) setHtml(result);
      })
      .catch(() => {
        if (active) setHtml(null);
      });
    return () => {
      active = false;
    };
  }, [code, language, mode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-slate-900/60',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-200/80 px-3 py-1.5 dark:border-white/10">
        <span className="font-mono text-[11px] uppercase tracking-wide text-slate-400">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
          aria-label="Copy code"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {html ? (
        <div
          className="shiki-container overflow-x-auto text-[13.5px] leading-6 [&_pre]:m-0 [&_pre]:bg-transparent [&_pre]:p-4 [&_code]:font-mono"
          // Shiki returns trusted, self-generated HTML for the given code string.
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-6 text-slate-700 dark:text-slate-200">
          <code>{code}</code>
        </pre>
      )}
      {caption ? (
        <div className="border-t border-slate-200/80 px-3 py-1.5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          {caption}
        </div>
      ) : null}
    </div>
  );
}
