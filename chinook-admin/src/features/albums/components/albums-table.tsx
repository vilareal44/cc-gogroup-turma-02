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
    return (
      <div className="rounded-md border border-dashed border-border p-12 text-center">
        <p className="font-display text-2xl italic text-bone/70">Sem prensagens no acervo.</p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Nenhum album bate com a busca.
        </p>
      </div>
    );
  }

  return (
    <>
      <ul className="divide-y divide-border border-y border-border">
        <li className="grid grid-cols-[64px_1.6fr_1fr_auto] gap-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>ID</span>
          <span>Título</span>
          <span>Artist</span>
          <span className="text-right">Ações</span>
        </li>
        {rows.map((r) => (
          <li
            key={r.albumId}
            className="group/row grid grid-cols-[64px_1.6fr_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-bone/[0.025]"
          >
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {String(r.albumId).padStart(4, "0")}
            </span>
            <div className="min-w-0">
              <Link
                href={`/albums/${r.albumId}/edit`}
                className="font-display text-xl leading-tight text-bone transition-colors hover:text-ember"
              >
                {r.title}
              </Link>
            </div>
            <span className="truncate font-body text-sm italic text-bone/70">
              {r.artistName ?? "—"}
            </span>
            <div className="flex items-center gap-3 opacity-70 transition-opacity group-hover/row:opacity-100">
              <Link
                href={`/albums/${r.albumId}/edit`}
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/80 hover:text-ember"
              >
                Editar
              </Link>
              <span aria-hidden className="text-border">
                |
              </span>
              <button
                type="button"
                onClick={() => setTarget(r)}
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/60 transition-colors hover:text-destructive"
              >
                Apagar
              </button>
            </div>
          </li>
        ))}
      </ul>
      <AlertDialog open={target !== null} onOpenChange={(o) => !o && setTarget(null)}>
        <AlertDialogContent className="border-border bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl tracking-tight">
              Apagar este album?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Vai apagar &ldquo;<span className="text-bone">{target?.title}</span>&rdquo; (#
              {target?.albumId}). Se houver tracks vinculadas, a operação falha.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={pending}
              className="bg-destructive/20 text-destructive hover:bg-destructive/30"
            >
              {pending ? "Apagando…" : "Apagar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
