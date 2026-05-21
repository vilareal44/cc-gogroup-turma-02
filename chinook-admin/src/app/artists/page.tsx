import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArtistsTable } from "@/features/artists/components/artists-table";
import { listArtists } from "@/features/artists/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function ArtistsPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listArtists(q);
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Artists</h1>
          <p className="text-sm text-muted-foreground">{rows.length} resultado(s).</p>
        </div>
        <Link href="/artists/new">
          <Button>Novo Artist</Button>
        </Link>
      </div>
      <form className="flex gap-2" action="/artists">
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Buscar por nome…"
          className="flex-1 rounded-md border bg-background px-3 py-1.5 text-sm"
        />
        <Button type="submit" variant="outline">
          Buscar
        </Button>
      </form>
      <ArtistsTable rows={rows} />
    </div>
  );
}
