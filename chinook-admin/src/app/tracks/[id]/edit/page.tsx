import { notFound } from "next/navigation";
import { FormShell, LinerNote } from "@/components/form-shell";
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

  const minutes = Math.floor(row.milliseconds / 60000);
  const seconds = Math.floor((row.milliseconds % 60000) / 1000);

  return (
    <FormShell
      eyebrow={`Editando · Track #${row.trackId}`}
      catNo={`Cat№ CHK·C·${String(row.trackId).padStart(4, "0")}`}
      title={row.name}
      blurb="Ajuste metadados, mude o album, refine o preço. Toda mudança fica versionada no banco."
      backHref="/tracks"
      backLabel="Voltar para Tracks"
      sidebar={
        <>
          <LinerNote title="Atualmente">
            <span className="font-mono">
              {minutes}:{String(seconds).padStart(2, "0")}
            </span>{" "}
            · <span className="font-mono">${Number(row.unitPrice).toFixed(2)}</span>
          </LinerNote>
          <LinerNote title="Cuidado ao deletar">
            Se a track está em InvoiceLine ou Playlist, a operação falha.
          </LinerNote>
        </>
      }
    >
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
    </FormShell>
  );
}
