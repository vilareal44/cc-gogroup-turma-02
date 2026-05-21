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
    return (
      <div className="rounded-md border border-dashed border-border p-12 text-center">
        <p className="font-display text-2xl italic text-bone/70">Sem faixas pra tocar.</p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Nenhuma track bate com a busca.
        </p>
      </div>
    );
  }

  return (
    <>
      <ul className="divide-y divide-border border-y border-border">
        <li className="hidden gap-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground md:grid md:grid-cols-[56px_1.6fr_1.2fr_72px_72px_auto]">
          <span>ID</span>
          <span>Faixa</span>
          <span>Album / Artist</span>
          <span className="text-right">Dur.</span>
          <span className="text-right">$</span>
          <span className="text-right">Ações</span>
        </li>
        {rows.map((r) => (
          <li
            key={r.trackId}
            className="group/row grid grid-cols-1 gap-2 py-4 transition-colors hover:bg-bone/[0.025] md:grid-cols-[56px_1.6fr_1.2fr_72px_72px_auto] md:items-center md:gap-4"
          >
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {String(r.trackId).padStart(4, "0")}
            </span>
            <div className="min-w-0">
              <Link
                href={`/tracks/${r.trackId}/edit`}
                className="font-display text-lg leading-tight text-bone transition-colors hover:text-ember"
              >
                {r.name}
              </Link>
              {r.composer && (
                <p className="mt-0.5 truncate text-xs italic text-muted-foreground">
                  comp. {r.composer}
                </p>
              )}
            </div>
            <div className="min-w-0 text-sm leading-tight text-bone/80">
              <p className="truncate">{r.albumTitle ?? "—"}</p>
              {r.artistName && (
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {r.artistName}
                </p>
              )}
            </div>
            <span className="text-left font-mono text-xs tabular-nums text-bone/85 md:text-right">
              {formatDuration(r.milliseconds)}
            </span>
            <span className="text-left font-mono text-xs tabular-nums text-bone/85 md:text-right">
              <span className="text-muted-foreground">$</span>
              {Number(r.unitPrice).toFixed(2)}
            </span>
            <div className="flex items-center gap-3 opacity-80 transition-opacity group-hover/row:opacity-100 md:justify-end">
              <Link
                href={`/tracks/${r.trackId}/edit`}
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
              Apagar esta track?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Vai apagar &ldquo;<span className="text-bone">{target?.name}</span>&rdquo; (#
              {target?.trackId}). Se a track estiver em InvoiceLine ou Playlist, a operação falha.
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
