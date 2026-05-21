import { FormShell, LinerNote } from "@/components/form-shell";
import { AlbumForm } from "@/features/albums/components/album-form";
import { listArtists } from "@/features/artists/server/queries";

export default async function NewAlbumPage() {
  const artists = await listArtists();
  return (
    <FormShell
      eyebrow="Novo registro · Album"
      catNo="Cat№ CHK·B·new"
      title={
        <>
          Prensa um <span className="italic text-ember">disco novo</span>.
        </>
      }
      blurb="Cadastre um novo album e amarre-o a um artist existente. Tracks vêm depois."
      backHref="/albums"
      backLabel="Voltar para Albums"
      sidebar={
        <>
          <LinerNote title="Artist primeiro">
            Se o artist ainda não existe, crie ele antes — o album depende dessa FK.
          </LinerNote>
          <LinerNote title="Título limpo">
            Sem aspas, sem itálicos no texto: a tipografia cuida disso.
          </LinerNote>
        </>
      }
    >
      <AlbumForm mode="create" artists={artists} />
    </FormShell>
  );
}
