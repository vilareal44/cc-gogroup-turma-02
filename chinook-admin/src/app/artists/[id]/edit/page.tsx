import { notFound } from "next/navigation";
import { ArtistForm } from "@/features/artists/components/artist-form";
import { getArtist } from "@/features/artists/server/queries";

type Params = Promise<{ id: string }>;

export default async function EditArtistPage({ params }: { params: Params }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();
  const row = await getArtist(numericId);
  if (!row) notFound();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Editar Artist #{row.artistId}</h1>
      <ArtistForm mode="edit" initial={{ artistId: row.artistId, name: row.name ?? "" }} />
    </div>
  );
}
