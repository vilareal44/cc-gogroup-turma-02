import { z } from "zod";

export const artistSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(120),
});

export type ArtistInput = z.infer<typeof artistSchema>;
