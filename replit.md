# Revalida — 2ª Fase

App de preparação para a 2ª fase do Revalida, com treino multiplayer, resumos médicos, notícias e painel administrativo.

## Run & Operate

- `pnpm --filter @workspace/revalida run dev` — rodar o frontend (porta dinâmica via `PORT`)
- `pnpm --filter @workspace/api-server run dev` — rodar o API server (porta 5000)
- `pnpm run typecheck` — typecheck completo de todos os pacotes
- `pnpm run build` — typecheck + build de todos os pacotes

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter + TailwindCSS v4 + shadcn/ui
- Auth + DB: Supabase (auth, storage, realtime, PostgreSQL)
- API client: Express 5 (api-server artifact — usado apenas para /healthz por enquanto)
- Animações: Framer Motion
- Estado: React Context + TanStack Query

## Where things live

- `artifacts/revalida/src/` — código fonte do frontend
- `artifacts/revalida/src/pages/` — todas as páginas (admin/, training/, etc.)
- `artifacts/revalida/src/components/` — componentes compartilhados
- `artifacts/revalida/src/contexts/` — AuthContext, TrainingContext, RealtimeContext, ThemeContext
- `artifacts/revalida/src/lib/` — services do Supabase (resumosService, checklistService, etc.)
- `lib/api-spec/openapi.yaml` — spec OpenAPI do api-server (apenas /healthz ativo)

## Architecture decisions

- Auth e banco de dados ficam 100% no Supabase (não usa o banco Replit)
- O `api-server` existe mas o frontend não usa os hooks gerados — acessa Supabase diretamente via `@supabase/supabase-js`
- Realtime multiplayer via Supabase Realtime channels
- Temas claro/escuro via CSS variables + next-themes
- Roteamento client-side com Wouter (base path dinâmico via `import.meta.env.BASE_URL`)

## Product

- Login/cadastro com Supabase Auth
- Treino multiplayer e solo de estações OSCE
- Sistema de XP, ranking e conquistas
- Resumos médicos com editor de blocos (título, texto, imagem)
- Notícias com parser de vídeo (YouTube/Vimeo)
- Notas pessoais
- Painel administrativo (checklists, resumos, notícias, usuários, observabilidade)
- Chat em tempo real durante treinos

## User preferences

- Português brasileiro em toda a UI
- Não alterar sistemas estáveis (multiplayer, realtime, auth, rankings, chat, timer)
- Mudanças incrementais e isoladas, sem refatoração estrutural ampla

## Gotchas

- Variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` devem estar configuradas como env vars para o frontend funcionar
- O Supabase bucket `resumos-media` deve existir e estar público para upload de imagens
- A coluna `video_url` na tabela `resumos` deve existir no Supabase para o campo de vídeo funcionar
- Após mudanças no `package.json`, rodar `pnpm install` antes de reiniciar o workflow

## Pointers

- Ver skill `pnpm-workspace` para estrutura do monorepo e TypeScript
