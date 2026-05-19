# LMS Admin App

Private admin dashboard for managing LMS Admin App platform content. Administrators can
sign in, review operational dashboard screens, and maintain categories,
workshops, resources, coaches, and the relationships between those records.

## Features

- Authenticated admin routing with token-backed session management.
- Automatic access-token refresh and logout when refresh fails.
- Searchable, sortable, paginated admin lists backed by URL query parameters.
- Category management with create, edit, delete, and bulk-delete workflows.
- Workshop management with create, detail/edit, and related resource controls.
- Resource management with create, detail/edit, and related workshop controls.
- Coach management with create and detail/edit workflows.
- React Hook Form and Zod validation for form state and API payload shaping.
- Shared media and content controls, including photo uploads and rich text
  editing.
- User feedback through toasts, confirmation dialogs, panels, and unsaved-change
  handling.

## Tech Stack

- React 19 and TypeScript
- Vite 7
- Tailwind CSS v4
- React Router v7
- TanStack Query v5 and TanStack Table v8
- Zustand
- React Hook Form and Zod
- Axios
- Headless UI
- React Icons
- CKEditor 5

## Prerequisites

- Node.js 20 or newer is recommended.
- npm, using the lockfile generated for this project.
- Access to the backend API configured through `VITE_APP_END_POINT`.

## Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Update `.env` with the backend and application settings for your environment.

```bash
VITE_APP_ENV=DEV
VITE_APP_TITLE=ABT/RH Admin
VITE_APP_PREFIX=ABT-RH
VITE_APP_VERSION=0.01
VITE_APP_END_POINT=http://localhost:54321/
VITE_APP_FRONTEND_URL=http://localhost:5173
VITE_DEFAULT_COUNTRY=US
```

Start the development server:

```bash
npm run start:dev
```

The app runs on the Vite dev server, usually at `http://localhost:5173`.

## Scripts

```bash
npm run start:dev   # Start the Vite dev server with HMR
npm run build       # Type-check and build the production bundle
npm run lint        # Run ESLint with auto-fix and zero warnings allowed
npm run pretty      # Format source files with Prettier
npm run preview     # Preview the production build
```

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `VITE_APP_ENV` | Runtime environment label. |
| `VITE_APP_TITLE` | App title metadata. |
| `VITE_APP_PREFIX` | App prefix used by config and auth cookie naming. |
| `VITE_APP_VERSION` | App version value exposed to the frontend. |
| `VITE_APP_END_POINT` | Backend API base URL. |
| `VITE_APP_FRONTEND_URL` | Frontend origin used by local and deployed environments. |
| `VITE_DEFAULT_COUNTRY` | Default country value for phone/country-aware inputs. |

Do not commit real secrets or production tokens. Keep `.env.example` limited to
safe placeholder values.

## Project Structure

```text
src/
├── assets/          # Images, global styles, and third-party styles
├── modules/         # Feature modules for dashboard, auth, and content records
├── pages/           # Public and private route definitions
├── ui/              # Shared components, layouts, partials, and form controls
└── utils/           # API hooks, providers, helpers, and shared types
```

Feature modules commonly use this shape:

```text
containers/   # Data-aware screens and smart components
components/   # Feature-scoped UI components
forms/        # Forms, Zod schemas, and payload helpers
hooks/        # TanStack Query hooks and mutations
```

## Development Notes

- API calls should go through the shared `Api` class from `utils/hooks`.
- Data fetching and mutations should be wrapped in feature-level TanStack Query
  hooks.
- Forms should use the shared `Form` and field components from
  `ui/components/form`.
- Reusable directories should expose an `index.ts` barrel and imports should use
  existing barrels when available.
- Tailwind utility classes are used for styling; avoid inline styles.
- Run `npm run lint` after code changes. The lint command uses
  `--max-warnings 0`, so warnings fail the check.

## Commit Guidelines

Husky runs lint and build checks before commits. Commit messages must follow
Conventional Commits with one of these types:

```text
feat, fix, chore, docs, refactor, test, ci
```
