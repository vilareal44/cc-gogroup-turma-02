"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; no: string; hint: string };

const items: Item[] = [
  { href: "/artists", label: "Artists", no: "01", hint: "Vozes, bandas, intérpretes" },
  { href: "/albums", label: "Albums", no: "02", hint: "Pressings, edições, EPs" },
  { href: "/tracks", label: "Tracks", no: "03", hint: "Faixas, gêneros, mídia" },
];

export function SideNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Catálogo" className="space-y-1">
      {items.map((it) => {
        const active = pathname === it.href || pathname.startsWith(`${it.href}/`);
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active ? "page" : undefined}
            className="group/nav relative block py-3 transition-colors"
          >
            <div className="flex items-baseline gap-3">
              <span
                className={[
                  "font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                  active ? "text-ember" : "text-muted-foreground group-hover/nav:text-bone",
                ].join(" ")}
              >
                {it.no}
              </span>
              <span
                className={[
                  "font-display text-2xl leading-none tracking-tight transition-colors",
                  active ? "text-bone" : "text-bone/70 group-hover/nav:text-bone",
                ].join(" ")}
              >
                {it.label}
              </span>
              {active && (
                <span
                  aria-hidden
                  className="ml-auto mt-1 h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_18px_2px_var(--ember)]"
                />
              )}
            </div>
            <p className="ml-7 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
              {it.hint}
            </p>
            <span
              aria-hidden
              className={[
                "absolute -left-8 top-1/2 hidden h-px w-6 -translate-y-1/2 lg:block transition-all",
                active ? "bg-ember w-8" : "bg-border group-hover/nav:bg-bone/40",
              ].join(" ")}
            />
          </Link>
        );
      })}
    </nav>
  );
}
