"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field, FormActions } from "@/components/form-shell";
import { Input } from "@/components/ui/input";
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <Field
        label="Título"
        hint="O nome do disco — sem aspas, sem itálicos."
        error={errors.title?.message}
        name="title"
      >
        <Input
          id="title"
          {...register("title")}
          autoFocus
          className="h-12 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 font-display text-2xl tracking-tight text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 dark:bg-transparent"
        />
      </Field>

      <Field
        label="Artist"
        hint="Quem assina o album. FK obrigatória."
        error={errors.artistId?.message}
      >
        <Controller
          name="artistId"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value ? String(field.value) : ""}
              onValueChange={(v) => field.onChange(Number(v))}
            >
              <SelectTrigger className="h-11 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 py-2 font-body text-base text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 data-[size=default]:h-11 dark:bg-transparent dark:hover:bg-transparent">
                <SelectValue placeholder="Selecione um Artist…">
                  {(value) => {
                    const found = props.artists.find((a) => String(a.artistId) === String(value));
                    return found ? (found.name ?? `#${found.artistId}`) : "Selecione um Artist…";
                  }}
                </SelectValue>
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
      </Field>

      <FormActions
        pending={pending}
        primary={props.mode === "create" ? "Criar album" : "Salvar mudanças"}
        onCancel={() => router.back()}
      />
    </form>
  );
}
