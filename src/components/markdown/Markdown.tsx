import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from '@/components/markdown/CodeBlock';
import { cn } from '@/lib/utils';

export interface MarkdownProps {
  children: string;
  className?: string;
}

function extractText(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractText).join('');
  return '';
}

export function Markdown({ children, className }: MarkdownProps) {
  return (
    <div className={cn('lesson-prose', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children }) => <>{children}</>,
          code: ({ className: codeClass, children: codeChildren, ...props }) => {
            const match = /language-(\w+)/.exec(codeClass ?? '');
            const text = extractText(codeChildren).replace(/\n$/, '');
            if (match || text.includes('\n')) {
              return <CodeBlock code={text} language={match?.[1] ?? 'ts'} />;
            }
            return (
              <code className={codeClass} {...props}>
                {codeChildren}
              </code>
            );
          },
          a: ({ children, ...props }) => (
            <a {...props} target="_blank" rel="noreferrer noopener">
              {children}
            </a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
