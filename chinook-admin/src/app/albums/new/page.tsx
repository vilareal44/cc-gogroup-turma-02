import { AlbumForm } from "@/features/albums/components/album-form";
import { listArtists } from "@/features/artists/server/queries";

export default async function NewAlbumPage() {
  const artists = await listArtists();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Novo Album</h1>
      <AlbumForm mode="create" artists={artists} />
    </div>
  );
}
