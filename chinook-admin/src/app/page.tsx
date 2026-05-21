import { sql } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { album, artist, track } from "@/lib/db/schema";

async function countRows() {
  const [artists, albums, tracks] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(artist),
    db.select({ n: sql<number>`count(*)::int` }).from(album),
    db.select({ n: sql<number>`count(*)::int` }).from(track),
  ]);
  return {
    artists: artists[0]?.n ?? 0,
    albums: albums[0]?.n ?? 0,
    tracks: tracks[0]?.n ?? 0,
  };
}

type StatProps = {
  href: string;
  no: string;
  label: string;
  count: number;
  caption: string;
  delay: string;
};

function Stat({ href, no, label, count, caption, delay }: StatProps) {
  return (
    <Link
      href={href}
      className="group relative block animate-rise overflow-hidden border-l border-border pl-6 pr-4 py-5 transition-all hover:border-ember hover:pl-8"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">
          {no} / 03
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {caption}
        </span>
      </div>
      <div className="mt-3 flex items-end gap-3">
        <span className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.04em] text-bone transition-colors group-hover:text-ember">
          {count.toLocaleString("pt-BR")}
        </span>
        <span className="pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          registros
        </span>
      </div>
      <p className="mt-4 font-display text-2xl italic text-bone/85">{label}</p>
      <span
        aria-hidden
        className="mt-5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/60 transition-colors group-hover:text-ember"
      >
        Abrir catálogo
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

export default async function Home() {
  const counts = await countRows();
  const year = new Date().getFullYear();

  return (
    <div className="relative">
      {/* Masthead */}
      <header className="relative">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            Vol. XVII · Edição {year}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            Live from Postgres
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div className="animate-rise">
            <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.045em] text-bone">
              Catálogo
              <span className="block italic text-ember">vivo.</span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-pretty text-base leading-relaxed text-bone/75">
              Três entidades, mil pequenas decisões editoriais. Aqui você abre a gaveta do catálogo
              Chinook, escuta os <em className="italic text-bone">artists</em>, folheia os{" "}
              <em className="italic text-bone">albums</em> e cataloga as{" "}
              <em className="italic text-bone">tracks</em> uma por uma — como se cada faixa fosse
              uma prensagem nova.
            </p>
          </div>

          <div
            aria-hidden
            className="relative hidden h-44 w-44 shrink-0 animate-rise items-center justify-center justify-self-end lg:flex"
            style={{ animationDelay: "200ms" }}
          >
            <div className="absolute inset-0 rounded-full bg-disc animate-spin-slow" />
            <div className="absolute inset-3 rounded-full border border-border/50" />
            <div className="absolute inset-12 rounded-full border border-bone/20" />
            <div className="absolute inset-[68px] rounded-full bg-ember shadow-[0_0_30px_4px_var(--ember)]" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <span className="ribbon h-px w-full" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            ⌁ catálogo central · três faixas ⌁
          </span>
          <span className="ribbon h-px w-full" />
        </div>
      </header>

      {/* Stats grid */}
      <section className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat
          href="/artists"
          no="01"
          label="Artists"
          count={counts.artists}
          caption="Vozes & bandas"
          delay="80ms"
        />
        <Stat
          href="/albums"
          no="02"
          label="Albums"
          count={counts.albums}
          caption="Pressings & EPs"
          delay="160ms"
        />
        <Stat
          href="/tracks"
          no="03"
          label="Tracks"
          count={counts.tracks}
          caption="Faixas individuais"
          delay="240ms"
        />
      </section>

      {/* Liner notes */}
      <section className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ember">
            Notas internas
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-bone">
            O que mora aqui.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          <article className="bg-background p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">§ 01</p>
            <h3 className="mt-2 font-display text-xl text-bone">PKs sem sequência</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Inserts computam <span className="font-mono text-bone">MAX(id)+1</span> na hora. Sem
              SERIAL, sem mistério.
            </p>
          </article>
          <article className="bg-background p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">§ 02</p>
            <h3 className="mt-2 font-display text-xl text-bone">FKs estritas</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Apagar Artist com Album vinculado falha. Mensagem amigável, fundamento sólido.
            </p>
          </article>
          <article className="bg-background p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember">§ 03</p>
            <h3 className="mt-2 font-display text-xl text-bone">Preço em numeric</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span className="font-mono text-bone">UnitPrice</span> chega como string do driver —
              convertemos no ponto certo.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
