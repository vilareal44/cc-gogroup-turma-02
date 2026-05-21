"use client";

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
import { createTrack, updateTrack } from "../server/actions";

export type AlbumOption = { albumId: number; title: string; artistName: string | null };
export type GenreOption = { genreId: number; name: string | null };
export type MediaTypeOption = { mediaTypeId: number; name: string | null };

type TrackInitial = {
  trackId: number;
  name: string;
  albumId: number | null;
  mediaTypeId: number;
  genreId: number | null;
  composer: string | null;
  milliseconds: number;
  bytes: number | null;
  unitPrice: string;
};

type Props =
  | {
      mode: "create";
      albums: AlbumOption[];
      genres: GenreOption[];
      mediaTypes: MediaTypeOption[];
      initial?: undefined;
    }
  | {
      mode: "edit";
      albums: AlbumOption[];
      genres: GenreOption[];
      mediaTypes: MediaTypeOption[];
      initial: TrackInitial;
    };

const NONE = "__none__";

type FormState = {
  name: string;
  albumId: string;
  mediaTypeId: string;
  genreId: string;
  composer: string;
  milliseconds: string;
  bytes: string;
  unitPrice: string;
};

function toPayload(v: FormState) {
  const intOrNull = (s: string) => {
    if (s === "" || s === NONE) return null;
    const n = Number(s);
    return Number.isFinite(n) && n > 0 ? Math.trunc(n) : null;
  };
  const intRequired = (s: string) => {
    const n = Number(s);
    return Number.isFinite(n) ? Math.trunc(n) : 0;
  };
  return {
    name: v.name.trim(),
    albumId: intOrNull(v.albumId),
    mediaTypeId: intRequired(v.mediaTypeId),
    genreId: intOrNull(v.genreId),
    composer: v.composer.trim() === "" ? null : v.composer.trim(),
    milliseconds: intRequired(v.milliseconds),
    bytes: v.bytes.trim() === "" ? null : intRequired(v.bytes),
    unitPrice: v.unitPrice.trim() === "" ? 0 : Number(v.unitPrice),
  };
}

export function TrackForm(props: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const defaults: FormState =
    props.mode === "edit"
      ? {
          name: props.initial.name,
          albumId: props.initial.albumId !== null ? String(props.initial.albumId) : NONE,
          mediaTypeId: String(props.initial.mediaTypeId),
          genreId: props.initial.genreId !== null ? String(props.initial.genreId) : NONE,
          composer: props.initial.composer ?? "",
          milliseconds: String(props.initial.milliseconds),
          bytes: props.initial.bytes !== null ? String(props.initial.bytes) : "",
          unitPrice: Number(props.initial.unitPrice).toFixed(2),
        }
      : {
          name: "",
          albumId: NONE,
          mediaTypeId: "",
          genreId: NONE,
          composer: "",
          milliseconds: "0",
          bytes: "",
          unitPrice: "0.99",
        };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormState>({ defaultValues: defaults });

  function onSubmit(values: FormState) {
    const payload = toPayload(values);
    startTransition(async () => {
      const res =
        props.mode === "create"
          ? await createTrack(payload)
          : await updateTrack(props.initial.trackId, payload);
      if (res.ok) {
        toast.success(props.mode === "create" ? "Track criada" : "Track atualizada");
        router.push("/tracks");
        router.refresh();
      } else {
        toast.error(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" {...register("name", { required: "Nome é obrigatório" })} autoFocus />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Album</Label>
          <Controller
            name="albumId"
            control={control}
            render={({ field }) => (
              <Select value={field.value || NONE} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="(nenhum)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE}>(nenhum)</SelectItem>
                  {props.albums.map((a) => (
                    <SelectItem key={a.albumId} value={String(a.albumId)}>
                      {a.title}
                      {a.artistName ? ` — ${a.artistName}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label>MediaType</Label>
          <Controller
            name="mediaTypeId"
            control={control}
            rules={{ validate: (v) => (v && v !== "" ? true : "Selecione um MediaType") }}
            render={({ field }) => (
              <Select value={field.value || ""} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione…" />
                </SelectTrigger>
                <SelectContent>
                  {props.mediaTypes.map((m) => (
                    <SelectItem key={m.mediaTypeId} value={String(m.mediaTypeId)}>
                      {m.name ?? `#${m.mediaTypeId}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.mediaTypeId && (
            <p className="text-sm text-destructive">{errors.mediaTypeId.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Genre</Label>
          <Controller
            name="genreId"
            control={control}
            render={({ field }) => (
              <Select value={field.value || NONE} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="(nenhum)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE}>(nenhum)</SelectItem>
                  {props.genres.map((g) => (
                    <SelectItem key={g.genreId} value={String(g.genreId)}>
                      {g.name ?? `#${g.genreId}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="composer">Composer</Label>
          <Input id="composer" {...register("composer")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="milliseconds">Duração (ms)</Label>
          <Input
            id="milliseconds"
            type="number"
            min={0}
            {...register("milliseconds", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bytes">Bytes</Label>
          <Input id="bytes" type="number" min={0} {...register("bytes")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="unitPrice">Preço unitário</Label>
          <Input
            id="unitPrice"
            type="number"
            min={0}
            step="0.01"
            {...register("unitPrice", { required: true })}
          />
        </div>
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
