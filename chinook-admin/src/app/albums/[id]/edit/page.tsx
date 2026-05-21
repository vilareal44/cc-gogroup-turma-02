import { notFound } from "next/navigation";
import { AlbumForm } from "@/features/albums/components/album-form";
import { getAlbum } from "@/features/albums/server/queries";
import { listArtists } from "@/features/artists/server/queries";

type Params = Promise<{ id: string }>;

export default async function EditAlbumPage({ params }: { params: Params }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();
  const [row, artists] = await Promise.all([getAlbum(numericId), listArtists()]);
  if (!row) notFound();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Editar Album #{row.albumId}</h1>
      <AlbumForm
        mode="edit"
        artists={artists}
        initial={{ albumId: row.albumId, title: row.title, artistId: row.artistId }}
      />
    </div>
  );
}
