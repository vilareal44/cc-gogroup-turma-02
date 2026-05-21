import { FormShell, LinerNote } from "@/components/form-shell";
import { ArtistForm } from "@/features/artists/components/artist-form";

export default function NewArtistPage() {
  return (
    <FormShell
      eyebrow="Novo registro · Artist"
      catNo="Cat№ CHK·A·new"
      title={
        <>
          Abre uma <span className="italic text-ember">ficha nova</span>.
        </>
      }
      blurb="Crie um novo artist no catálogo. Depois você pode pendurar albums e tracks neste nome."
      backHref="/artists"
      backLabel="Voltar para Artists"
      sidebar={
        <>
          <LinerNote title="Antes de salvar">
            O nome aparece exatamente como digitado, então capricha em maiúsculas, acentos e
            pontuação.
          </LinerNote>
          <LinerNote title="Sobre a PK">
            Não tem sequência: o id é calculado como <span className="font-mono">MAX+1</span>.
          </LinerNote>
        </>
      }
    >
      <ArtistForm mode="create" />
    </FormShell>
  );
}
