import { z } from "zod";

export const trackSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(200),
  albumId: z.number().int().positive().nullable(),
  mediaTypeId: z.number().int().positive("Selecione um MediaType"),
  genreId: z.number().int().positive().nullable(),
  composer: z.string().trim().max(220).nullable(),
  milliseconds: z.number().int().nonnegative("Duração inválida"),
  bytes: z.number().int().nonnegative().nullable(),
  unitPrice: z.number().nonnegative("Preço inválido"),
});

export type TrackInput = z.infer<typeof trackSchema>;
