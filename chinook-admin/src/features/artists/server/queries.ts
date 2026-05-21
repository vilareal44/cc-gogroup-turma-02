import { asc, eq, ilike } from "drizzle-orm";
import { db } from "@/lib/db";
import { artist } from "@/lib/db/schema";

export async function listArtists(search?: string) {
  const base = db.select().from(artist);
  const rows = await (search ? base.where(ilike(artist.name, `%${search}%`)) : base)
    .orderBy(asc(artist.name))
    .limit(200);
  return rows;
}

export async function getArtist(id: number) {
  const rows = await db.select().from(artist).where(eq(artist.artistId, id)).limit(1);
  return rows[0] ?? null;
}
