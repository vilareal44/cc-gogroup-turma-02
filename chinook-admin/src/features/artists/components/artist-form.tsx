"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field, FormActions } from "@/components/form-shell";
import { Input } from "@/components/ui/input";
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <Field
        label="Nome"
        hint="Como aparece na capa do disco."
        error={errors.name?.message}
        name="name"
      >
        <Input
          id="name"
          {...register("name")}
          autoFocus
          className="h-12 w-full rounded-none border-x-0 border-t-0 border-b border-border bg-transparent px-0 font-display text-2xl tracking-tight text-bone shadow-none focus-visible:border-ember focus-visible:ring-0 dark:bg-transparent"
        />
      </Field>

      <FormActions
        pending={pending}
        primary={props.mode === "create" ? "Criar artist" : "Salvar mudanças"}
        onCancel={() => router.back()}
      />
    </form>
  );
}
