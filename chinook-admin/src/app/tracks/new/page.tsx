import { TrackForm } from "@/features/tracks/components/track-form";
import { listAlbumsForPicker, listGenres, listMediaTypes } from "@/features/tracks/server/queries";

export default async function NewTrackPage() {
  const [albums, genres, mediaTypes] = await Promise.all([
    listAlbumsForPicker(),
    listGenres(),
    listMediaTypes(),
  ]);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Nova Track</h1>
      <TrackForm mode="create" albums={albums} genres={genres} mediaTypes={mediaTypes} />
    </div>
  );
}
