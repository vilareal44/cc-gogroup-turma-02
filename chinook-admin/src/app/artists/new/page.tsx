import { ArtistForm } from "@/features/artists/components/artist-form";

export default function NewArtistPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Novo Artist</h1>
      <ArtistForm mode="create" />
    </div>
  );
}
