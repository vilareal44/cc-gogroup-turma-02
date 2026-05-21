import { notFound } from "next/navigation";
import { FormShell, LinerNote } from "@/components/form-shell";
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
    <FormShell
      eyebrow={`Editando · Artist #${row.artistId}`}
      catNo={`Cat№ CHK·A·${String(row.artistId).padStart(4, "0")}`}
      title={
        <>
          {row.name ?? "—"}
          <span className="block text-bone/40">·</span>
        </>
      }
      blurb="Renomeie ou ajuste este artist. Qualquer album já vinculado continua apontando para a mesma ficha."
      backHref="/artists"
      backLabel="Voltar para Artists"
      sidebar={
        <>
          <LinerNote title="ID imutável">
            <span className="font-mono text-bone">#{row.artistId}</span> permanece. Só o nome muda.
          </LinerNote>
          <LinerNote title="Cuidado ao deletar">
            Se houver albums vinculados, a constraint quebra. Apague ou re-aponte os albums antes.
          </LinerNote>
        </>
      }
    >
      <ArtistForm mode="edit" initial={{ artistId: row.artistId, name: row.name ?? "" }} />
    </FormShell>
  );
}
