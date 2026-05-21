"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { artist } from "@/lib/db/schema";
import { artistSchema } from "../schema";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function nextArtistId(): Promise<number> {
  const [row] = await db
    .select({ next: sql<number>`coalesce(max(${artist.artistId}), 0) + 1` })
    .from(artist);
  return row?.next ?? 1;
}

export async function createArtist(input: unknown): Promise<Result<{ artistId: number }>> {
  const parsed = artistSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const id = await nextArtistId();
    await db.insert(artist).values({ artistId: id, name: parsed.data.name });
    revalidatePath("/artists");
    revalidatePath("/");
    return { ok: true, data: { artistId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function updateArtist(
  id: number,
  input: unknown,
): Promise<Result<{ artistId: number }>> {
  const parsed = artistSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const updated = await db
      .update(artist)
      .set({ name: parsed.data.name })
      .where(eq(artist.artistId, id))
      .returning({ artistId: artist.artistId });
    if (updated.length === 0) return { ok: false, error: "Artist não encontrado" };
    revalidatePath("/artists");
    revalidatePath("/albums");
    return { ok: true, data: { artistId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function deleteArtist(id: number): Promise<Result<{ artistId: number }>> {
  try {
    const deleted = await db
      .delete(artist)
      .where(eq(artist.artistId, id))
      .returning({ artistId: artist.artistId });
    if (deleted.length === 0) return { ok: false, error: "Artist não encontrado" };
    revalidatePath("/artists");
    revalidatePath("/");
    return { ok: true, data: { artistId: id } };
  } catch (err) {
    if (isFkError(err)) {
      return { ok: false, error: "Esse Artist tem Albums vinculados. Apague-os primeiro." };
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
