import { notFound } from "next/navigation";
import { TrackForm } from "@/features/tracks/components/track-form";
import {
  getTrack,
  listAlbumsForPicker,
  listGenres,
  listMediaTypes,
} from "@/features/tracks/server/queries";

type Params = Promise<{ id: string }>;

export default async function EditTrackPage({ params }: { params: Params }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();
  const [row, albums, genres, mediaTypes] = await Promise.all([
    getTrack(numericId),
    listAlbumsForPicker(),
    listGenres(),
    listMediaTypes(),
  ]);
  if (!row) notFound();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Editar Track #{row.trackId}</h1>
      <TrackForm
        mode="edit"
        albums={albums}
        genres={genres}
        mediaTypes={mediaTypes}
        initial={{
          trackId: row.trackId,
          name: row.name,
          albumId: row.albumId,
          mediaTypeId: row.mediaTypeId,
          genreId: row.genreId,
          composer: row.composer,
          milliseconds: row.milliseconds,
          bytes: row.bytes,
          unitPrice: row.unitPrice,
        }}
      />
    </div>
  );
}
