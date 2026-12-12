import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center py-10">
      <Card className="max-w-lg text-center">
        <CardBody className="space-y-4 p-8">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-500">
            <Compass className="h-7 w-7" />
          </span>
          <div>
            <p className="font-mono text-sm text-slate-400">404</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              This page is undefined
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              We could not find that lesson or page. It may have moved, or the URL might be
              mistyped.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Link to="/learn" className={buttonVariants({ size: 'md' })}>
              <ArrowLeft className="h-4 w-4" /> Back to curriculum
            </Link>
            <Link to="/" className={buttonVariants({ variant: 'outline', size: 'md' })}>
              Home
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
