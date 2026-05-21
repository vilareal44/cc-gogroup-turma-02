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
import { deleteTrack } from "../server/actions";

export type TrackRow = {
  trackId: number;
  name: string;
  composer: string | null;
  milliseconds: number;
  unitPrice: string;
  albumTitle: string | null;
  artistName: string | null;
};

function formatDuration(ms: number): string {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function TracksTable({ rows }: { rows: TrackRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [target, setTarget] = useState<TrackRow | null>(null);

  function confirmDelete() {
    if (!target) return;
    const id = target.trackId;
    startTransition(async () => {
      const res = await deleteTrack(id);
      if (res.ok) {
        toast.success(`Track #${id} apagada`);
        setTarget(null);
        router.refresh();
      } else {
        toast.error(res.error);
      }
    });
  }

  if (rows.length === 0) {
    return <p className="text-muted-foreground">Nenhuma track encontrada.</p>;
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">ID</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Album / Artist</TableHead>
            <TableHead className="w-20">Duração</TableHead>
            <TableHead className="w-20 text-right">Preço</TableHead>
            <TableHead className="w-48 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.trackId}>
              <TableCell className="font-mono text-xs">{r.trackId}</TableCell>
              <TableCell>
                <div>{r.name}</div>
                {r.composer && <div className="text-xs text-muted-foreground">{r.composer}</div>}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {r.albumTitle ?? "—"}
                {r.artistName ? ` · ${r.artistName}` : ""}
              </TableCell>
              <TableCell className="font-mono text-xs">{formatDuration(r.milliseconds)}</TableCell>
              <TableCell className="text-right font-mono text-xs">
                {Number(r.unitPrice).toFixed(2)}
              </TableCell>
              <TableCell className="text-right">
                <Link href={`/tracks/${r.trackId}/edit`}>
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
            <AlertDialogTitle>Apagar Track?</AlertDialogTitle>
            <AlertDialogDescription>
              Vai apagar &quot;{target?.name}&quot; (#{target?.trackId}). Se a track estiver em
              InvoiceLine ou Playlist, a operação falha.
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
