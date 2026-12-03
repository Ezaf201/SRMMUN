import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export interface RouteStubPageProps {
  title: string;
  routePath: string;
  milestone: string;
  description: string;
  nextLinks?: Array<{ label: string; to: string }>;
}

export function RouteStubPage({
  title,
  routePath,
  milestone,
  description,
  nextLinks = [],
}: RouteStubPageProps) {
  useDocumentTitle(title);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-accent">
            {milestone}
          </span>
          <span className="rounded-full border border-border px-3 py-1 font-mono text-ink-muted">
            {routePath}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">{description}</p>

        {nextLinks.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {nextLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex min-h-10 items-center rounded-lg border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
