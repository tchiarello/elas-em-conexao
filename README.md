# Elas em Conexão Monorepo

This workspace now contains a pnpm monorepo with:

- a Vite + React frontend in apps/web
- a Cloudflare Worker API in apps/api
- shared TypeScript utilities in packages/shared
- a typed API client in packages/api-client

## 🚀 Getting started

### Prerequisites

- Node.js 18+
- pnpm 9+

### Installation

```bash
pnpm install
cp .env.example .env
```

### Development

```bash
pnpm dev
```

This starts the web app and API together from the repository root.

### Individual commands

```bash
pnpm dev:web
pnpm dev:api
pnpm build
pnpm test
pnpm lint
```

## 🧱 Project structure

```text
/
├── apps/
│   ├── web/
│   └── api/
├── packages/
│   ├── shared/
│   └── api-client/
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── .env.example
```

## ☁️ Production notes

- The frontend reads VITE_API_BASE_URL from environment variables.
- The API worker uses Cloudflare bindings and secrets in production and local env values in development.
- Wrangler is configured for local development and deployment in apps/api.

## 📝 License

This project is private.
