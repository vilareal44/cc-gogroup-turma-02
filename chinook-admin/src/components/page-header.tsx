import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  catNo: string;
  title: ReactNode;
  subtitle: ReactNode;
  action?: { href: string; label: string };
};

export function PageHeader({ eyebrow, catNo, title, subtitle, action }: Props) {
  return (
    <header className="relative">
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember">{eyebrow}</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          {catNo}
        </p>
      </div>
      <div className="mt-4 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_auto]">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-bone">
            {title}
          </h1>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        </div>
        {action && (
          <Link
            href={action.href}
            className="group/cta inline-flex shrink-0 items-center gap-3 self-end border border-bone/40 bg-bone px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink transition-all hover:border-ember hover:bg-ember"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember transition-all group-hover/cta:bg-ink" />
            {action.label}
            <span className="transition-transform group-hover/cta:translate-x-1">→</span>
          </Link>
        )}
      </div>
      <div className="ribbon mt-10 h-px w-full" />
    </header>
  );
}
