import { asc, eq, ilike } from "drizzle-orm";
import { db } from "@/lib/db";
import { album, artist, genre, mediaType, track } from "@/lib/db/schema";

export async function listTracks(search?: string) {
  const base = db
    .select({
      trackId: track.trackId,
      name: track.name,
      composer: track.composer,
      milliseconds: track.milliseconds,
      unitPrice: track.unitPrice,
      albumTitle: album.title,
      artistName: artist.name,
    })
    .from(track)
    .leftJoin(album, eq(album.albumId, track.albumId))
    .leftJoin(artist, eq(artist.artistId, album.artistId));

  const rows = await (search ? base.where(ilike(track.name, `%${search}%`)) : base)
    .orderBy(asc(track.name))
    .limit(100);
  return rows;
}

export async function getTrack(id: number) {
  const rows = await db.select().from(track).where(eq(track.trackId, id)).limit(1);
  return rows[0] ?? null;
}

export async function listMediaTypes() {
  return db.select().from(mediaType).orderBy(asc(mediaType.name));
}

export async function listGenres() {
  return db.select().from(genre).orderBy(asc(genre.name));
}

export async function listAlbumsForPicker() {
  return db
    .select({ albumId: album.albumId, title: album.title, artistName: artist.name })
    .from(album)
    .leftJoin(artist, eq(artist.artistId, album.artistId))
    .orderBy(asc(album.title));
}
