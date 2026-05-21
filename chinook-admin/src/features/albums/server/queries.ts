import { asc, eq, ilike } from "drizzle-orm";
import { db } from "@/lib/db";
import { album, artist } from "@/lib/db/schema";

export async function listAlbums(search?: string) {
  const base = db
    .select({
      albumId: album.albumId,
      title: album.title,
      artistId: album.artistId,
      artistName: artist.name,
    })
    .from(album)
    .leftJoin(artist, eq(artist.artistId, album.artistId));
  const rows = await (search ? base.where(ilike(album.title, `%${search}%`)) : base)
    .orderBy(asc(album.title))
    .limit(200);
  return rows;
}

export async function getAlbum(id: number) {
  const rows = await db.select().from(album).where(eq(album.albumId, id)).limit(1);
  return rows[0] ?? null;
}
