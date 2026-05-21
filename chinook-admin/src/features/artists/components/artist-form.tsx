"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type ArtistInput, artistSchema } from "../schema";
import { createArtist, updateArtist } from "../server/actions";

type Props =
  | { mode: "create"; initial?: undefined }
  | { mode: "edit"; initial: { artistId: number; name: string } };

export function ArtistForm(props: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ArtistInput>({
    resolver: zodResolver(artistSchema),
    defaultValues: { name: props.mode === "edit" ? props.initial.name : "" },
  });

  function onSubmit(values: ArtistInput) {
    startTransition(async () => {
      const res =
        props.mode === "create"
          ? await createArtist(values)
          : await updateArtist(props.initial.artistId, values);
      if (res.ok) {
        toast.success(props.mode === "create" ? "Artist criado" : "Artist atualizado");
        router.push("/artists");
        router.refresh();
      } else {
        toast.error(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" {...register("name")} autoFocus />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Salvando…" : props.mode === "create" ? "Criar" : "Salvar"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={pending}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
