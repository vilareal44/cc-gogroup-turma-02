import { FormShell, LinerNote } from "@/components/form-shell";
import { TrackForm } from "@/features/tracks/components/track-form";
import { listAlbumsForPicker, listGenres, listMediaTypes } from "@/features/tracks/server/queries";

export default async function NewTrackPage() {
  const [albums, genres, mediaTypes] = await Promise.all([
    listAlbumsForPicker(),
    listGenres(),
    listMediaTypes(),
  ]);
  return (
    <FormShell
      eyebrow="Novo registro · Track"
      catNo="Cat№ CHK·C·new"
      title={
        <>
          Grava uma <span className="italic text-ember">faixa nova</span>.
        </>
      }
      blurb="Cadastre uma nova track com gênero, mídia, duração e preço. Album é opcional, mas recomendado."
      backHref="/tracks"
      backLabel="Voltar para Tracks"
      sidebar={
        <>
          <LinerNote title="MediaType obrigatório">
            Sem isso, o banco recusa. CD, MPEG, AAC, vinyl — escolha o suporte.
          </LinerNote>
          <LinerNote title="Duração em ms">
            3:30 ≈ <span className="font-mono">210000</span>. Sim, é tosco — culpe o schema.
          </LinerNote>
          <LinerNote title="Preço numeric">
            Use ponto como separador decimal. Vai virar string no driver, convertemos pra você.
          </LinerNote>
        </>
      }
    >
      <TrackForm mode="create" albums={albums} genres={genres} mediaTypes={mediaTypes} />
    </FormShell>
  );
}
