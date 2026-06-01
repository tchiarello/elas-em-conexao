# Elas em Conexão

A modern web application built with React, TypeScript, and Vite. This project manages and displays editions content using a headless CMS approach.

## 📋 Project Overview

Elas em Conexão is a dynamic web platform that showcases different editions and their content. The application fetches data from Contentful (headless CMS) and presents it in a responsive, modern interface with rich text rendering capabilities.

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Material-UI (MUI)** - Component library for polished UI

### Content Management

- **Contentful** - Headless CMS for managing editions and content
- **@contentful/rich-text-react-renderer** - Rich text rendering for Contentful content

### Code Quality

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS transformation

### CI/CD & Deployment

- **GitHub Actions** - Continuous integration and deployment
- **Environment Variables** - Secure credential management via GitHub Secrets

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Contentful credentials
```

### Development

```bash
npm run dev
```

The dev server will run at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/     # Reusable React components
├── pages/          # Page-level components
├── services/       # API and service integration
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
├── constants/      # Application constants
├── lib/            # Contentful client setup
└── assets/         # Static assets
```

## 🔄 Deployment

The project uses GitHub Actions for automated builds and deployments. Secrets are securely managed through GitHub repository settings:

1. **CONTENTFUL_SPACE_ID** - Contentful space identifier
2. **CONTENTFUL_ACCESS_TOKEN** - Contentful API access token
3. **CONTENTFUL_PREVIEW_TOKEN** - Contentful preview API token

Workflows run on push to `main` and `develop` branches, and on pull requests.

## 📝 License

This project is private.
