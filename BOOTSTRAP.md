# Bootstrap — Novo projeto web

> Gerado por `bootstrap-web-app` em 2026-05-21.
> Este arquivo é autocontido: tudo que você precisa pra iniciar o projeto está aqui.

## Resumo da stack

| Categoria | Escolha |
|---|---|
| Tipo de aplicação | Fullstack SSR/SSG |
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript strict |
| Package manager | pnpm |
| UI components | shadcn/ui |
| Estilização | Tailwind CSS v4 |
| Forms + validação | React Hook Form + Zod |
| Estado | TanStack Query + Zustand |
| Backend / API | Rotas embutidas + Server Actions |
| Banco + ORM | PostgreSQL (Neon) + Drizzle |
| Auth | — (sem autenticação por enquanto) |
| Email | — |
| Testes | — (adicionar depois) |
| Lint + Format | Biome |
| Deploy | Vercel |

---

## 1. Scaffold inicial

Execute em ordem (substitua `meu-app` pelo nome real):

```bash
# 1. Criar projeto base Next.js 15 com App Router + TS + Tailwind
pnpm create next-app@latest meu-app \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-pnpm \
  --eslint=false

cd meu-app

# 2. Inicializar shadcn/ui (escolha "New York" + zinc como base; aceita defaults)
pnpm dlx shadcn@latest init

# 3. Adicionar alguns componentes iniciais úteis
pnpm dlx shadcn@latest add button input label form card sonner

# 4. Inicializar Biome (substitui ESLint/Prettier)
pnpm add -D -E @biomejs/biome
pnpm dlx @biomejs/biome init
```

## 2. Dependências adicionais

Agrupadas por categoria. Rode em blocos:

```bash
# Estado e data fetching
pnpm add @tanstack/react-query @tanstack/react-query-devtools zustand

# Forms e validação
pnpm add react-hook-form zod @hookform/resolvers

# Banco e ORM (Neon + Drizzle)
pnpm add drizzle-orm @neondatabase/serverless
pnpm add -D drizzle-kit dotenv tsx
```

## 3. Configs

### `tsconfig.json`

Garanta `strict: true` (o create-next-app já define). Confirme:

```jsonc
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### `biome.json`

```jsonc
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
  "files": { "ignoreUnknown": true, "ignore": [".next", "node_modules", "drizzle"] },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "javascript": {
    "formatter": { "quoteStyle": "double", "semicolons": "always", "trailingCommas": "all" }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "style": { "useImportType": "error", "noNonNullAssertion": "warn" },
      "suspicious": { "noExplicitAny": "warn" },
      "correctness": { "useExhaustiveDependencies": "warn" }
    }
  },
  "organizeImports": { "enabled": true }
}
```

### Tailwind v4 — `src/app/globals.css`

Tailwind v4 dispensa `tailwind.config.ts`. Use o CSS-first config:

```css
@import "tailwindcss";

@theme {
  --font-sans: ui-sans-serif, system-ui, sans-serif;
}

/* tokens do shadcn aqui (preenchidos pelo init) */
```

### `drizzle.config.ts`

```ts
import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict: true,
});
```

### `src/lib/db/index.ts`

```ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

### `src/lib/db/schema.ts`

```ts
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// exemplo — troque pelo schema real
export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
```

### `src/lib/query-client.tsx` (TanStack Query provider)

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000 } },
  }));
  return (
    <QueryClientProvider client={client}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

Plugue no `src/app/layout.tsx` envolvendo `{children}`.

### `.env.example`

```
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
```

## 4. Estrutura de pastas

Padrão **feature-first**:

```
src/
├── app/                    # rotas (App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   └── (features)/         # rotas agrupadas por feature, se quiser
├── components/
│   ├── ui/                 # shadcn primitives (gerado pelo CLI)
│   └── shared/             # componentes compartilhados entre features
├── features/
│   └── {nome-da-feature}/
│       ├── components/
│       ├── hooks/
│       ├── server/         # server actions
│       │   └── actions.ts
│       └── schema.ts       # zod schemas
├── lib/
│   ├── db/                 # drizzle client + schema
│   │   ├── index.ts
│   │   └── schema.ts
│   ├── query-client.tsx    # TanStack Query provider
│   └── utils.ts            # cn() + helpers
└── styles/                 # (opcional, se precisar de CSS extra)
drizzle/                    # migrations geradas
```

## 5. Scripts no `package.json`

```json
{
  "scripts": {
    "dev": "next dev --turbo",
    "build": "next build",
    "start": "next start",
    "lint": "biome lint .",
    "format": "biome format --write .",
    "check": "biome check --write .",
    "typecheck": "tsc --noEmit",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  }
}
```

## 6. CLAUDE.md inicial

Crie `CLAUDE.md` na raiz com este conteúdo:

```markdown
# CLAUDE.md

Este arquivo orienta o Claude Code ao trabalhar neste repo.

## Stack

- Framework: Next.js 15 (App Router) + React 19
- Linguagem: TypeScript strict
- UI: shadcn/ui + Tailwind CSS v4
- Estado: TanStack Query (server state) + Zustand (UI state)
- Forms: React Hook Form + Zod
- DB: PostgreSQL (Neon) + Drizzle ORM
- Lint/Format: Biome
- Deploy: Vercel

## Comandos principais

- `pnpm dev` — dev server (Turbo)
- `pnpm build` — build de produção
- `pnpm check` — lint + format + organize imports (Biome)
- `pnpm typecheck` — tsc --noEmit
- `pnpm db:push` — sincroniza schema com o DB (dev)
- `pnpm db:generate` — gera migrations a partir do schema
- `pnpm db:migrate` — aplica migrations (produção)
- `pnpm db:studio` — abre Drizzle Studio

## Convenções

- **Estrutura**: feature-first em `src/features/{feature}/`. Componentes genéricos em `src/components/`. Primitives shadcn em `src/components/ui/`.
- **Server actions**: ficam em `src/features/{feature}/server/actions.ts`, sempre com schema zod validando input. Marcar com `"use server"` no topo.
- **Schemas**: um `schema.ts` por feature, exporta tipos via `z.infer<typeof schema>`.
- **Componentes**: PascalCase. Hooks em camelCase iniciando com `use`. Arquivos seguem o nome do export default.
- **Imports**: usar alias `@/*`. Nunca imports relativos profundos (`../../../`). Use `import type` pra types.
- **Server state**: TanStack Query via hooks `useFoo()` em `features/{feature}/hooks/`.
- **UI state global**: Zustand stores em `features/{feature}/store.ts` (só quando precisar — `useState` resolve a maioria dos casos).
- **Error handling**: server actions retornam `{ ok: true; data: T } | { ok: false; error: string }`. Nada de throw em código de UI.
- **Estilo**: Tailwind utility-first. CSS solto só em `globals.css` via `@layer`.

## Como adicionar uma feature nova

1. Cria `src/features/{nome}/` com `components/`, `hooks/`, `server/`, `schema.ts`.
2. Define schema zod em `schema.ts`; exporta tipos.
3. Server action em `server/actions.ts` (com `"use server"` e validação zod).
4. UI consome:
   - **Read**: hook com TanStack Query (`useQuery` chamando route handler ou wrapper de server action).
   - **Write**: server action diretamente (via `<form action={action}>` ou `useFormState`).
5. Adiciona rota em `src/app/...` que importa os componentes da feature.

## DB

- Schema em `src/lib/db/schema.ts`. Sempre adicione `createdAt` e `updatedAt` em tabelas mutáveis.
- Em dev, use `pnpm db:push` pra iterar rápido. Em produção, sempre `db:generate` + `db:migrate`.
- Acesso ao DB sempre via `db` exportado de `src/lib/db`.

## Commits

Conventional commits: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`.

## Antes de considerar uma task pronta

Rode: `pnpm check && pnpm typecheck && pnpm build`.
```

## 7. Próximos passos

- [ ] Rodar os comandos da seção **1. Scaffold inicial**
- [ ] Rodar as instalações da seção **2. Dependências adicionais**
- [ ] Criar `CLAUDE.md` na raiz com o conteúdo da seção **6**
- [ ] Aplicar os configs da seção **3** (`biome.json`, `drizzle.config.ts`, `src/lib/db/...`, `src/lib/query-client.tsx`)
- [ ] Atualizar `scripts` no `package.json` conforme seção **5**
- [ ] Criar projeto no Neon (https://console.neon.tech) e copiar `DATABASE_URL`
- [ ] Copiar `.env.example` pra `.env.local` e preencher
- [ ] Rodar `pnpm db:push` pra criar o schema inicial
- [ ] Rodar `pnpm dev` e validar que sobe em http://localhost:3000
- [ ] `git init && git add . && git commit -m "chore: bootstrap"` + push pro GitHub
- [ ] Conectar repo na Vercel + configurar env var `DATABASE_URL` lá
- [ ] (Opcional) Adicionar GitHub Action mínimo: `pnpm install && pnpm check && pnpm typecheck && pnpm build`

## 8. Decisões adiadas (adicionar quando precisar)

Foram deixadas de fora pra manter o bootstrap enxuto. Pra cada uma, segue a recomendação pra quando voltar:

- **Auth**: Better-Auth (type-safe, próprio DB, sem lock-in) — integra liso com Drizzle.
- **Email transacional**: Resend + React Email — templates em JSX.
- **Testes**: Vitest (unit/component) + Playwright (E2E). Mínimo: `pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react` e um `vitest.config.ts`.
- **Analytics**: PostHog (product analytics + feature flags num provider só).
- **Error tracking**: Sentry.
- **Payments**: Stripe.

## 9. Recursos úteis

- Next.js 15 — https://nextjs.org/docs
- shadcn/ui — https://ui.shadcn.com
- Tailwind v4 — https://tailwindcss.com/docs
- Drizzle ORM — https://orm.drizzle.team
- Neon — https://neon.tech/docs
- TanStack Query — https://tanstack.com/query/latest
- Zustand — https://zustand.docs.pmnd.rs
- React Hook Form — https://react-hook-form.com
- Zod — https://zod.dev
- Biome — https://biomejs.dev
