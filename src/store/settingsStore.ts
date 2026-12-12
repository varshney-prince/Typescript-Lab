import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  theme: ThemeMode;
  editorFontSize: number;
  reduceMotion: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: (resolvedIsDark: boolean) => void;
  setEditorFontSize: (size: number) => void;
  setReduceMotion: (reduce: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      editorFontSize: 14,
      reduceMotion: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: (resolvedIsDark) => set({ theme: resolvedIsDark ? 'light' : 'dark' }),
      setEditorFontSize: (editorFontSize) =>
        set({ editorFontSize: Math.min(22, Math.max(11, editorFontSize)) }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
    }),
    { name: 'ts-lab-settings' },
  ),
);
