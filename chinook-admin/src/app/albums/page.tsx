import { PageHeader } from "@/components/page-header";
import { SearchBar } from "@/components/search-bar";
import { AlbumsTable } from "@/features/albums/components/albums-table";
import { listAlbums } from "@/features/albums/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function AlbumsPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listAlbums(q);
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Lado B · 02 · Albums"
        catNo="Cat№ CHK·B·02"
        title={
          <>
            Pressings &
            <br />
            <span className="italic text-ember">capas.</span>
          </>
        }
        subtitle={
          <>
            Cada album pertence a um <em className="italic text-bone">artist</em> e abriga uma
            constelação de <em className="italic text-bone">tracks</em>. Aqui é onde a edição mora.
          </>
        }
        action={{ href: "/albums/new", label: "Novo Album" }}
      />
      <SearchBar
        action="/albums"
        placeholder="Buscar album por título…"
        defaultValue={q}
        resultCount={rows.length}
        resultNoun="resultado(s)"
      />
      <AlbumsTable rows={rows} />
    </div>
  );
}
