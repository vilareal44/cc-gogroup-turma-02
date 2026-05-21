"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type AlbumInput, albumSchema } from "../schema";
import { createAlbum, updateAlbum } from "../server/actions";

type ArtistOption = { artistId: number; name: string | null };

type Props =
  | { mode: "create"; artists: ArtistOption[]; initial?: undefined }
  | {
      mode: "edit";
      artists: ArtistOption[];
      initial: { albumId: number; title: string; artistId: number };
    };

export function AlbumForm(props: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AlbumInput>({
    resolver: zodResolver(albumSchema),
    defaultValues:
      props.mode === "edit"
        ? { title: props.initial.title, artistId: props.initial.artistId }
        : { title: "", artistId: 0 },
  });

  function onSubmit(values: AlbumInput) {
    startTransition(async () => {
      const res =
        props.mode === "create"
          ? await createAlbum(values)
          : await updateAlbum(props.initial.albumId, values);
      if (res.ok) {
        toast.success(props.mode === "create" ? "Album criado" : "Album atualizado");
        router.push("/albums");
        router.refresh();
      } else {
        toast.error(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Título</Label>
        <Input id="title" {...register("title")} autoFocus />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>
      <div className="space-y-2">
        <Label>Artist</Label>
        <Controller
          name="artistId"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value ? String(field.value) : ""}
              onValueChange={(v) => field.onChange(Number(v))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um Artist" />
              </SelectTrigger>
              <SelectContent>
                {props.artists.map((a) => (
                  <SelectItem key={a.artistId} value={String(a.artistId)}>
                    {a.name ?? `#${a.artistId}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.artistId && <p className="text-sm text-destructive">{errors.artistId.message}</p>}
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
