import Link from 'next/link';
import { buttonVariants } from '@/components/ui/Button';

interface ContentPlaceholderProps {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function ContentPlaceholder({
  title,
  description,
  primaryHref = '/jobs',
  primaryLabel = 'Browse Jobs',
  secondaryHref = '/',
  secondaryLabel = 'Back Home',
}: ContentPlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-border bg-background/60 p-10">
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        <p className="mt-3 text-muted-foreground">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={primaryHref} className={buttonVariants()}>
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className={buttonVariants({ variant: 'outline' })}>
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
