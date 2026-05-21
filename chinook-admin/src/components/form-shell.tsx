import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  catNo: string;
  title: ReactNode;
  blurb: ReactNode;
  backHref: string;
  backLabel: string;
  children: ReactNode;
  sidebar?: ReactNode;
};

export function FormShell({
  eyebrow,
  catNo,
  title,
  blurb,
  backHref,
  backLabel,
  children,
  sidebar,
}: Props) {
  return (
    <div className="space-y-10">
      <header>
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-ember"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          {backLabel}
        </Link>
        <div className="mt-6 flex items-baseline justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember">{eyebrow}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            {catNo}
          </p>
        </div>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.9] tracking-[-0.04em] text-bone">
          {title}
        </h1>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">{blurb}</p>
        <div className="ribbon mt-8 h-px w-full" />
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_240px]">
        <div className="min-w-0">{children}</div>
        {sidebar && (
          <aside className="space-y-6 border-l border-border pl-6 lg:sticky lg:top-12 lg:self-start">
            {sidebar}
          </aside>
        )}
      </div>
    </div>
  );
}

export function LinerNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-bone/75">{children}</p>
    </div>
  );
}

export function Field({
  label,
  hint,
  error,
  name,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  name?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr]">
      <label htmlFor={name} className="pt-3">
        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ember">
          {label}
        </span>
        {hint && (
          <span className="mt-2 block max-w-[16ch] text-xs italic text-muted-foreground">
            {hint}
          </span>
        )}
      </label>
      <div className="min-w-0">
        {children}
        {error && (
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-destructive">
            ⚠ {error}
          </p>
        )}
      </div>
    </div>
  );
}

export function FormActions({
  pending,
  primary,
  onCancel,
}: {
  pending: boolean;
  primary: string;
  onCancel: () => void;
}) {
  return (
    <div className="flex items-center justify-end gap-3 border-t border-border pt-6">
      <button
        type="button"
        onClick={onCancel}
        disabled={pending}
        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-bone disabled:opacity-50"
      >
        Cancelar
      </button>
      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-3 border border-ember bg-ember px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink transition-all hover:border-bone hover:bg-bone disabled:opacity-60"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        {pending ? "Salvando…" : primary}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
}
