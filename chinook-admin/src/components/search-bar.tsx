type Props = {
  action: string;
  placeholder: string;
  defaultValue?: string;
  resultCount: number;
  resultNoun: string;
};

export function SearchBar({ action, placeholder, defaultValue, resultCount, resultNoun }: Props) {
  return (
    <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <form action={action} className="group relative w-full lg:max-w-xl">
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-ember"
        >
          ⌕
        </span>
        <input
          name="q"
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className="w-full border-b border-border bg-transparent py-3 pl-6 pr-24 text-base text-bone placeholder:text-muted-foreground/70 focus:border-ember focus:outline-none"
        />
        <button
          type="submit"
          className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/70 transition-colors hover:text-ember"
        >
          Buscar →
        </button>
      </form>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        <span className="text-bone">{resultCount.toLocaleString("pt-BR")}</span> {resultNoun}
        {defaultValue ? <span className="text-bone/70"> · q={`"${defaultValue}"`}</span> : null}
      </p>
    </div>
  );
}
