import { Link } from 'react-router-dom';
import { ExternalLink, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/70 py-8 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p className="flex items-center gap-1.5">
          Built with <Heart className="h-3.5 w-3.5 text-rose-500" /> for people learning TypeScript.
        </p>
        <div className="flex items-center gap-4">
          <Link to="/learn" className="transition hover:text-brand-600 dark:hover:text-brand-300">
            Curriculum
          </Link>
          <Link
            to="/playground"
            className="transition hover:text-brand-600 dark:hover:text-brand-300"
          >
            Playground
          </Link>
          <a
            href="https://www.typescriptlang.org/docs/"
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-1.5 transition hover:text-brand-600 dark:hover:text-brand-300"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            TS Docs
          </a>
        </div>
      </div>
    </footer>
  );
}
