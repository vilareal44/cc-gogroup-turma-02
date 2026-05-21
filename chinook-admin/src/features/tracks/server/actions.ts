"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { track } from "@/lib/db/schema";
import { trackSchema } from "../schema";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function nextTrackId(): Promise<number> {
  const [row] = await db
    .select({ next: sql<number>`coalesce(max(${track.trackId}), 0) + 1` })
    .from(track);
  return row?.next ?? 1;
}

function toRow(data: ReturnType<typeof trackSchema.parse>) {
  return {
    name: data.name,
    albumId: data.albumId ?? null,
    mediaTypeId: data.mediaTypeId,
    genreId: data.genreId ?? null,
    composer: data.composer ?? null,
    milliseconds: data.milliseconds,
    bytes: data.bytes ?? null,
    unitPrice: data.unitPrice.toFixed(2),
  };
}

export async function createTrack(input: unknown): Promise<Result<{ trackId: number }>> {
  const parsed = trackSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const id = await nextTrackId();
    await db.insert(track).values({ trackId: id, ...toRow(parsed.data) });
    revalidatePath("/tracks");
    revalidatePath("/");
    return { ok: true, data: { trackId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function updateTrack(
  id: number,
  input: unknown,
): Promise<Result<{ trackId: number }>> {
  const parsed = trackSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const updated = await db
      .update(track)
      .set(toRow(parsed.data))
      .where(eq(track.trackId, id))
      .returning({ trackId: track.trackId });
    if (updated.length === 0) return { ok: false, error: "Track não encontrado" };
    revalidatePath("/tracks");
    return { ok: true, data: { trackId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function deleteTrack(id: number): Promise<Result<{ trackId: number }>> {
  try {
    const deleted = await db
      .delete(track)
      .where(eq(track.trackId, id))
      .returning({ trackId: track.trackId });
    if (deleted.length === 0) return { ok: false, error: "Track não encontrado" };
    revalidatePath("/tracks");
    revalidatePath("/");
    return { ok: true, data: { trackId: id } };
  } catch (err) {
    if (isFkError(err)) {
      return {
        ok: false,
        error: "Essa Track está em InvoiceLine ou Playlist. Remova essas referências primeiro.",
      };
    }
    return { ok: false, error: errMessage(err) };
  }
}

function isFkError(err: unknown): boolean {
  const code = (err as { code?: string } | null)?.code;
  if (code === "23503") return true;
  const msg = errMessage(err).toLowerCase();
  return msg.includes("foreign key") || msg.includes("violates foreign");
}

function errMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}
