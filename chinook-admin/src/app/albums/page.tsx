import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlbumsTable } from "@/features/albums/components/albums-table";
import { listAlbums } from "@/features/albums/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function AlbumsPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listAlbums(q);
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Albums</h1>
          <p className="text-sm text-muted-foreground">{rows.length} resultado(s).</p>
        </div>
        <Link href="/albums/new">
          <Button>Novo Album</Button>
        </Link>
      </div>
      <form className="flex gap-2" action="/albums">
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Buscar por título…"
          className="flex-1 rounded-md border bg-background px-3 py-1.5 text-sm"
        />
        <Button type="submit" variant="outline">
          Buscar
        </Button>
      </form>
      <AlbumsTable rows={rows} />
    </div>
  );
}
