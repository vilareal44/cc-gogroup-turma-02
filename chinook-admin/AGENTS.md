<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Chinook Admin — agent guide

## Stack

- Framework: Next.js 16 (App Router, Turbopack default) + React 19
- Linguagem: TypeScript strict
- UI: shadcn/ui + Tailwind CSS v4
- Estado: TanStack Query (client) + Zustand (UI state) — wireado, mas as 3 telas CRUD usam RSC + server actions
- Forms: React Hook Form + Zod
- DB: PostgreSQL (Neon) + Drizzle ORM, schema **introspectado** (não escrito à mão) via `pnpm db:pull`
- Lint/Format: Biome 2
- Deploy: Vercel (não configurado nessa fase)

## Comandos

- `pnpm dev` — dev server (Turbopack)
- `pnpm build` — build de produção
- `pnpm check` — lint + format + organize imports (Biome)
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm db:pull` — **regenera `src/lib/db/schema.ts`** a partir do Neon (Chinook é fonte da verdade)
- `pnpm db:studio` — abre Drizzle Studio

> Não rode `db:push` / `db:generate` / `db:migrate` — o banco já existe e não pertence a este projeto. Mudanças de schema vêm do banco pra cá via `db:pull`.

## Convenções

- **Estrutura**: feature-first em `src/features/{feature}/`. Primitives shadcn em `src/components/ui/`.
- **Server actions**: `src/features/{feature}/server/actions.ts`, `"use server"` no topo, validam input com Zod, retornam `{ ok: true, data } | { ok: false, error: string }`.
- **Queries (read)**: `src/features/{feature}/server/queries.ts`, importam `db` direto. Chamadas de Server Components.
- **Schemas**: um `schema.ts` por feature; exporta tipos via `z.infer`.
- **Imports**: alias `@/*`. Sem `../../` profundo. `import type` pra types.
- **Estilo**: Tailwind utility-first. CSS solto só em `globals.css`.

## Chinook: pegadinhas do schema

- Identificadores em PascalCase com aspas duplas (ex.: `"ArtistId"`). Drizzle gera nomes camelCase no TS mapeando pra strings PascalCase no SQL — confira `src/lib/db/schema.ts`.
- **Sem `SERIAL` / sequência** nos PKs. Inserts precisam computar `MAX(id)+1` na hora.
- FKs estritas: deletar Artist com Albums vinculados falha por constraint — capture o erro e mostre mensagem amigável.
- `UnitPrice` é `numeric` no Postgres → vem como `string` no driver; converta com `Number(...)` na UI ou use `z.coerce.number()` no input.

## Antes de considerar pronto

`pnpm check && pnpm typecheck && pnpm build` precisam passar limpos.
