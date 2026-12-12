import { useEffect } from 'react';
import { useResolvedTheme } from '@/hooks/useResolvedTheme';

/**
 * Applies the resolved theme to the <html> element so Tailwind's `dark:`
 * variant (and the native color scheme) stay in sync with the store.
 */
export function ThemeSync() {
  const resolved = useResolvedTheme();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.style.colorScheme = resolved;
  }, [resolved]);

  return null;
}
