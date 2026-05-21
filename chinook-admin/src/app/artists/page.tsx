import { PageHeader } from "@/components/page-header";
import { SearchBar } from "@/components/search-bar";
import { ArtistsTable } from "@/features/artists/components/artists-table";
import { listArtists } from "@/features/artists/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function ArtistsPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listArtists(q);
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Lado A · 01 · Artists"
        catNo="Cat№ CHK·A·01"
        title={
          <>
            Vozes &
            <br />
            <span className="italic text-ember">bandas.</span>
          </>
        }
        subtitle={
          <>
            Quem assina cada lado deste catálogo. Pode ser uma banda, um trio, um solo de jazz —
            cada nome aqui ancora um ou mais <em className="italic text-bone">albums</em>.
          </>
        }
        action={{ href: "/artists/new", label: "Novo Artist" }}
      />
      <SearchBar
        action="/artists"
        placeholder="Buscar artist por nome…"
        defaultValue={q}
        resultCount={rows.length}
        resultNoun="resultado(s)"
      />
      <ArtistsTable rows={rows} />
    </div>
  );
}
