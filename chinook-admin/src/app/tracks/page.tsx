import { PageHeader } from "@/components/page-header";
import { SearchBar } from "@/components/search-bar";
import { TracksTable } from "@/features/tracks/components/tracks-table";
import { listTracks } from "@/features/tracks/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function TracksPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listTracks(q);
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Lado C · 03 · Tracks"
        catNo="Cat№ CHK·C·03"
        title={
          <>
            Faixa
            <br />
            por <span className="italic text-ember">faixa.</span>
          </>
        }
        subtitle={
          <>
            Cada track carrega gênero, mídia, duração e preço. Sem busca, mostramos as 100 primeiras
            — use o campo abaixo pra abrir o resto do acervo.
          </>
        }
        action={{ href: "/tracks/new", label: "Nova Track" }}
      />
      <SearchBar
        action="/tracks"
        placeholder="Buscar track por nome…"
        defaultValue={q}
        resultCount={rows.length}
        resultNoun={q ? "resultado(s)" : "faixas (top 100)"}
      />
      <TracksTable rows={rows} />
    </div>
  );
}
