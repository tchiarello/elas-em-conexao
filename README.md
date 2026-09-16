# Elas em Conexão Monorepo

This workspace contains an npm monorepo with:

- a Vite + React frontend in apps/web
- a Cloudflare Worker API in apps/api
- shared TypeScript utilities in packages/shared
- a typed API client in packages/api-client

## 🚀 Getting started

### Prerequisites

- Node.js 18+
- npm 10+

### Installation

```bash
npm install
cp .env.example .env
```

### Development

```bash
npm run dev
```

This starts the web app and API together from the repository root.

### Individual commands

```bash
npm run dev:web
npm run dev:api
npm run build
npm run test
npm run lint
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
├── package-lock.json
├── turbo.json
└── .env.example
```

## ☁️ Production notes

- The frontend reads VITE_API_BASE_URL from environment variables.
- The API worker reads CONTENTFUL_SPACE_ID, CONTENTFUL_ACCESS_TOKEN, and CONTENTFUL_PREVIEW_TOKEN from Cloudflare secrets in production. Set them with `wrangler secret put` from `apps/api`.
- Local API development reads those same values from `apps/api/.env`.
- Wrangler is configured for local development and deployment in apps/api.

## 📝 License

This project is private.
