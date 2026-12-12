import { Editor } from '@monaco-editor/react';
import { setupMonaco } from '@/lib/editor/setupMonaco';
import { useResolvedTheme } from '@/hooks/useResolvedTheme';
import { useSettingsStore } from '@/store/settingsStore';
import { cn } from '@/lib/utils';

// Configure Monaco (local bundle, worker wiring, TS defaults) the first time
// an editor component is loaded. This keeps Monaco out of the initial bundle.
setupMonaco();

export interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language?: string;
  readOnly?: boolean;
  height?: number | string;
  className?: string;
  onRun?: () => void;
}

export function CodeEditor({
  value,
  onChange,
  language = 'typescript',
  readOnly = false,
  height = 320,
  className,
  onRun,
}: CodeEditorProps) {
  const mode = useResolvedTheme();
  const fontSize = useSettingsStore((state) => state.editorFontSize);

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-slate-200 dark:border-white/10',
        className,
      )}
    >
      <Editor
        height={height}
        language={language}
        theme={mode === 'dark' ? 'vs-dark' : 'vs'}
        value={value}
        onChange={(next) => onChange?.(next ?? '')}
        loading={
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading editor…
          </div>
        }
        onMount={(editor, monaco) => {
          if (onRun) {
            editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => onRun());
          }
        }}
        options={{
          fontSize,
          readOnly,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
          fontLigatures: true,
          tabSize: 2,
          automaticLayout: true,
          wordWrap: 'on',
          padding: { top: 14, bottom: 14 },
          lineNumbers: 'on',
          renderLineHighlight: 'all',
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          overviewRulerBorder: false,
          guides: { indentation: true },
          quickSuggestions: true,
          suggestOnTriggerCharacters: true,
        }}
      />
    </div>
  );
}
