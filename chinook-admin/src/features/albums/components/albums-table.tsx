"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteAlbum } from "../server/actions";

export type AlbumRow = {
  albumId: number;
  title: string;
  artistId: number;
  artistName: string | null;
};

export function AlbumsTable({ rows }: { rows: AlbumRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [target, setTarget] = useState<AlbumRow | null>(null);

  function confirmDelete() {
    if (!target) return;
    const id = target.albumId;
    startTransition(async () => {
      const res = await deleteAlbum(id);
      if (res.ok) {
        toast.success(`Album #${id} apagado`);
        setTarget(null);
        router.refresh();
      } else {
        toast.error(res.error);
      }
    });
  }

  if (rows.length === 0) {
    return <p className="text-muted-foreground">Nenhum album encontrado.</p>;
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">ID</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Artist</TableHead>
            <TableHead className="w-48 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.albumId}>
              <TableCell className="font-mono text-xs">{r.albumId}</TableCell>
              <TableCell>{r.title}</TableCell>
              <TableCell className="text-muted-foreground">{r.artistName ?? "—"}</TableCell>
              <TableCell className="text-right">
                <Link href={`/albums/${r.albumId}/edit`}>
                  <Button variant="ghost" size="sm">
                    Editar
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => setTarget(r)}
                >
                  Apagar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <AlertDialog open={target !== null} onOpenChange={(o) => !o && setTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apagar Album?</AlertDialogTitle>
            <AlertDialogDescription>
              Vai apagar &quot;{target?.title}&quot; (#{target?.albumId}). Se houver tracks
              vinculadas, a operação falha.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} disabled={pending}>
              {pending ? "Apagando…" : "Apagar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
