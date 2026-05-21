import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TracksTable } from "@/features/tracks/components/tracks-table";
import { listTracks } from "@/features/tracks/server/queries";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export default async function TracksPage({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const rows = await listTracks(q);
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Tracks</h1>
          <p className="text-sm text-muted-foreground">
            {rows.length} resultado(s) {q ? `pra "${q}"` : "(mostrando 100 primeiras)"}.
          </p>
        </div>
        <Link href="/tracks/new">
          <Button>Nova Track</Button>
        </Link>
      </div>
      <form className="flex gap-2" action="/tracks">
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
      <TracksTable rows={rows} />
    </div>
  );
}
