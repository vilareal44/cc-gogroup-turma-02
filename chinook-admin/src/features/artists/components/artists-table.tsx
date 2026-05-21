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
import { deleteArtist } from "../server/actions";

export type ArtistRow = { artistId: number; name: string | null };

export function ArtistsTable({ rows }: { rows: ArtistRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [target, setTarget] = useState<ArtistRow | null>(null);

  function confirmDelete() {
    if (!target) return;
    const id = target.artistId;
    startTransition(async () => {
      const res = await deleteArtist(id);
      if (res.ok) {
        toast.success(`Artist #${id} apagado`);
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
        <p className="font-display text-2xl italic text-bone/70">Nada nos arquivos.</p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Nenhum artist bate com a busca.
        </p>
      </div>
    );
  }

  return (
    <>
      <ul className="divide-y divide-border border-y border-border">
        <li className="grid grid-cols-[64px_1fr_auto] gap-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>ID</span>
          <span>Nome</span>
          <span className="text-right">Ações</span>
        </li>
        {rows.map((r, i) => (
          <li
            key={r.artistId}
            className="group/row grid grid-cols-[64px_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-bone/[0.025]"
          >
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {String(r.artistId).padStart(4, "0")}
            </span>
            <div className="min-w-0">
              <Link
                href={`/artists/${r.artistId}/edit`}
                className="font-display text-xl leading-tight text-bone transition-colors hover:text-ember"
              >
                {r.name ?? "—"}
              </Link>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Faixa #{i + 1} · catálogo central
              </p>
            </div>
            <div className="flex items-center gap-3 opacity-70 transition-opacity group-hover/row:opacity-100">
              <Link
                href={`/artists/${r.artistId}/edit`}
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
              Apagar este artist?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Vai apagar &ldquo;
              <span className="text-bone">{target?.name ?? "—"}</span>&rdquo; (#{target?.artistId}).
              Se houver albums vinculados, a operação falha.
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
