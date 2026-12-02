# Elas em Conexão

Monorepo for the Elas em Conexão project, a React website that presents the
project's magazine editions and team.

## Stack

- React 18 and React Router
- Vite and TypeScript
- Tailwind CSS and Sass
- Contentful CMS
- Cloudflare Workers and Hono
- npm workspaces and Turborepo

## Project structure

```text
apps/
  web/        React frontend
  api/        Cloudflare Worker API
packages/
  shared/     Shared health and API types/functions
  api-client/ Typed API client
```

## Getting started

### Prerequisites

- Node.js
- npm 10

### Installation

```bash
npm install
```

The project uses separate environment files for each app.

For the API, copy `apps/api/.env.example` to `apps/api/.env.local` and provide
the Contentful values:

```text
CONTENTFUL_SPACE_ID=
CONTENTFUL_ACCESS_TOKEN=
CONTENTFUL_PREVIEW_TOKEN=
```

`CONTENTFUL_PREVIEW_TOKEN` is currently included in the worker environment
type, while the active entries endpoint uses `CONTENTFUL_SPACE_ID` and
`CONTENTFUL_ACCESS_TOKEN`.

For the frontend, copy `apps/web/.env.example` to `apps/web/.env.local`.
The default API URL is `http://127.0.0.1:8787`.

```text
VITE_API_BASE_URL=http://127.0.0.1:8787
```

### Development

Start both apps from the repository root:

```bash
npm run dev
```

Run one app at a time:

```bash
npm run dev:web
npm run dev:api
```

The API runs on port `8787` and the Vite development server runs on its
default Vite port.

### Other commands

```bash
npm run build
npm run test
npm run lint
```

The web app has build and lint scripts. The API has build and Vitest test
scripts.

## Frontend routes

- `/` - latest edition and recent editions
- `/previous-editions` - edition archive with year filtering and pagination
- `/about-us` - project information and team members

Edition and team data is loaded through the API's Contentful proxy.

## API

The Cloudflare Worker exposes:

- `GET /` - health response
- `GET /health` - health response
- `GET /api/health` - health response
- `GET /api/contentful/entries?content_type=<content-type>` - Contentful entries

For example:

```bash
curl "http://127.0.0.1:8787/api/contentful/entries?content_type=magazine"
```

The worker requires `CONTENTFUL_SPACE_ID` and `CONTENTFUL_ACCESS_TOKEN`.
Configure them locally in `apps/api/.env.local` or as Cloudflare secrets in
production:

```bash
cd apps/api
npx wrangler secret put CONTENTFUL_SPACE_ID
npx wrangler secret put CONTENTFUL_ACCESS_TOKEN
```

## Deployment

The Cloudflare Worker configuration is in `apps/api/wrangler.toml`.
Deploy the API from the repository root with:

```bash
npm run deploy --workspace=@elas-em-conexao/api
```

Deploy or host the Vite frontend according to the target environment and set
`VITE_API_BASE_URL` to the public API URL.
