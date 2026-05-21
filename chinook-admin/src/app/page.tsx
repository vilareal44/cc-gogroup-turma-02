import { sql } from "drizzle-orm";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";
import { album, artist, track } from "@/lib/db/schema";

async function countRows() {
  const [artists, albums, tracks] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(artist),
    db.select({ n: sql<number>`count(*)::int` }).from(album),
    db.select({ n: sql<number>`count(*)::int` }).from(track),
  ]);
  return {
    artists: artists[0]?.n ?? 0,
    albums: albums[0]?.n ?? 0,
    tracks: tracks[0]?.n ?? 0,
  };
}

export default async function Home() {
  const counts = await countRows();
  const items = [
    { href: "/artists", title: "Artists", count: counts.artists, desc: "Bandas e cantores." },
    {
      href: "/albums",
      title: "Albums",
      count: counts.albums,
      desc: "Discos, vinculados a um Artist.",
    },
    {
      href: "/tracks",
      title: "Tracks",
      count: counts.tracks,
      desc: "Faixas individuais com gênero, mídia e preço.",
    },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Chinook Admin</h1>
        <p className="text-muted-foreground">
          CRUD pras 3 entidades centrais do catálogo. Outras tabelas (Customer, Invoice,
          Employee&hellip;) aparecem só como FK em dropdowns.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((it) => (
          <Link key={it.href} href={it.href}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle>{it.title}</CardTitle>
                <CardDescription>{it.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{it.count.toLocaleString("pt-BR")}</p>
                <p className="text-xs text-muted-foreground">registros</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
