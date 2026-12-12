import { createHighlighter, type Highlighter } from 'shiki';

let highlighterPromise: Promise<Highlighter> | null = null;

const THEMES = {
  dark: 'github-dark',
  light: 'github-light',
} as const;

const LANGS = ['ts', 'js', 'json', 'bash', 'html', 'css', 'markdown'];

export function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [THEMES.dark, THEMES.light],
      langs: LANGS,
    });
  }
  return highlighterPromise;
}

export async function highlightCode(
  code: string,
  lang: string,
  mode: 'dark' | 'light',
): Promise<string> {
  const highlighter = await getHighlighter();
  const supported = LANGS.includes(lang) ? lang : 'ts';
  return highlighter.codeToHtml(code, {
    lang: supported,
    theme: mode === 'dark' ? THEMES.dark : THEMES.light,
  });
}

export function shikiThemeName(mode: 'dark' | 'light'): string {
  return mode === 'dark' ? THEMES.dark : THEMES.light;
}
