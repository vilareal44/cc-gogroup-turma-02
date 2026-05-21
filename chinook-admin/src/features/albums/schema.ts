import { z } from "zod";

export const albumSchema = z.object({
  title: z.string().trim().min(1, "Título é obrigatório").max(160),
  artistId: z.coerce.number().int().positive("Selecione um Artist"),
});

export type AlbumInput = z.infer<typeof albumSchema>;
