import { notFound } from "next/navigation";
import { FormShell, LinerNote } from "@/components/form-shell";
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
    <FormShell
      eyebrow={`Editando · Album #${row.albumId}`}
      catNo={`Cat№ CHK·B·${String(row.albumId).padStart(4, "0")}`}
      title={row.title}
      blurb="Renomeie o album ou re-aponte para outro artist. Tracks vinculadas seguem o album."
      backHref="/albums"
      backLabel="Voltar para Albums"
      sidebar={
        <>
          <LinerNote title="ID imutável">
            <span className="font-mono text-bone">#{row.albumId}</span> permanece.
          </LinerNote>
          <LinerNote title="Cuidado ao deletar">
            Tracks vinculadas seguram o album. Apague ou re-aponte as tracks antes.
          </LinerNote>
        </>
      }
    >
      <AlbumForm
        mode="edit"
        artists={artists}
        initial={{ albumId: row.albumId, title: row.title, artistId: row.artistId }}
      />
    </FormShell>
  );
}
