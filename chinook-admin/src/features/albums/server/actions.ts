"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { album } from "@/lib/db/schema";
import { albumSchema } from "../schema";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

async function nextAlbumId(): Promise<number> {
  const [row] = await db
    .select({ next: sql<number>`coalesce(max(${album.albumId}), 0) + 1` })
    .from(album);
  return row?.next ?? 1;
}

export async function createAlbum(input: unknown): Promise<Result<{ albumId: number }>> {
  const parsed = albumSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const id = await nextAlbumId();
    await db.insert(album).values({ albumId: id, ...parsed.data });
    revalidatePath("/albums");
    revalidatePath("/");
    return { ok: true, data: { albumId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function updateAlbum(
  id: number,
  input: unknown,
): Promise<Result<{ albumId: number }>> {
  const parsed = albumSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Inválido" };
  try {
    const updated = await db
      .update(album)
      .set(parsed.data)
      .where(eq(album.albumId, id))
      .returning({ albumId: album.albumId });
    if (updated.length === 0) return { ok: false, error: "Album não encontrado" };
    revalidatePath("/albums");
    revalidatePath("/tracks");
    return { ok: true, data: { albumId: id } };
  } catch (err) {
    return { ok: false, error: errMessage(err) };
  }
}

export async function deleteAlbum(id: number): Promise<Result<{ albumId: number }>> {
  try {
    const deleted = await db
      .delete(album)
      .where(eq(album.albumId, id))
      .returning({ albumId: album.albumId });
    if (deleted.length === 0) return { ok: false, error: "Album não encontrado" };
    revalidatePath("/albums");
    revalidatePath("/");
    return { ok: true, data: { albumId: id } };
  } catch (err) {
    if (isFkError(err)) {
      return { ok: false, error: "Esse Album tem Tracks vinculadas. Apague-as primeiro." };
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
