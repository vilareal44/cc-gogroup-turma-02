"use client";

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

const inputBase =
  "h-11 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 font-body text-base text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 dark:bg-transparent";
const inputBig =
  "h-12 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 font-display text-2xl tracking-tight text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 dark:bg-transparent";
const inputMono =
  "h-11 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 font-mono text-base tabular-nums text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 dark:bg-transparent";
const triggerEditorial =
  "h-11 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 py-2 font-body text-base text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 data-[size=default]:h-11 dark:bg-transparent dark:hover:bg-transparent";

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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <Field
        label="Nome"
        hint="Título da faixa, como impresso no encarte."
        error={errors.name?.message}
        name="name"
      >
        <Input
          id="name"
          {...register("name", { required: "Nome é obrigatório" })}
          autoFocus
          className={inputBig}
        />
      </Field>

      <Field label="Album" hint="A qual prensagem essa faixa pertence (opcional).">
        <Controller
          name="albumId"
          control={control}
          render={({ field }) => (
            <Select value={field.value || NONE} onValueChange={field.onChange}>
              <SelectTrigger className={triggerEditorial}>
                <SelectValue placeholder="(nenhum)">
                  {(value) => {
                    if (!value || value === NONE) return "(nenhum)";
                    const found = props.albums.find((a) => String(a.albumId) === String(value));
                    if (!found) return value;
                    return found.artistName ? `${found.title} — ${found.artistName}` : found.title;
                  }}
                </SelectValue>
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
      </Field>

      <Field
        label="MediaType"
        hint="O formato da mídia. Obrigatório."
        error={errors.mediaTypeId?.message}
      >
        <Controller
          name="mediaTypeId"
          control={control}
          rules={{ validate: (v) => (v && v !== "" ? true : "Selecione um MediaType") }}
          render={({ field }) => (
            <Select value={field.value || ""} onValueChange={field.onChange}>
              <SelectTrigger className={triggerEditorial}>
                <SelectValue placeholder="Selecione…">
                  {(value) => {
                    if (!value) return "Selecione…";
                    const found = props.mediaTypes.find(
                      (m) => String(m.mediaTypeId) === String(value),
                    );
                    return found ? (found.name ?? `#${found.mediaTypeId}`) : value;
                  }}
                </SelectValue>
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
      </Field>

      <Field label="Genre" hint="Para indexar e filtrar (opcional).">
        <Controller
          name="genreId"
          control={control}
          render={({ field }) => (
            <Select value={field.value || NONE} onValueChange={field.onChange}>
              <SelectTrigger className={triggerEditorial}>
                <SelectValue placeholder="(nenhum)">
                  {(value) => {
                    if (!value || value === NONE) return "(nenhum)";
                    const found = props.genres.find((g) => String(g.genreId) === String(value));
                    return found ? (found.name ?? `#${found.genreId}`) : value;
                  }}
                </SelectValue>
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
      </Field>

      <Field label="Composer" hint="Crédito autoral, opcional.">
        <Input id="composer" {...register("composer")} className={inputBase} />
      </Field>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <Field label="Duração (ms)">
          <Input
            id="milliseconds"
            type="number"
            min={0}
            {...register("milliseconds", { required: true })}
            className={inputMono}
          />
        </Field>
        <Field label="Bytes">
          <Input id="bytes" type="number" min={0} {...register("bytes")} className={inputMono} />
        </Field>
        <Field label="Preço unitário">
          <Input
            id="unitPrice"
            type="number"
            min={0}
            step="0.01"
            {...register("unitPrice", { required: true })}
            className={inputMono}
          />
        </Field>
      </div>

      <FormActions
        pending={pending}
        primary={props.mode === "create" ? "Criar track" : "Salvar mudanças"}
        onCancel={() => router.back()}
      />
    </form>
  );
}
