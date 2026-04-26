# Copilot Instructions

React 19 + TypeScript + Vite frontend with Tailwind CSS v4, React Router v7, TanStack Query v5, and Zustand v5.

## Project Structure

```
src/
├── modules/         # Feature modules (landing pages, etc.)
│   └── <feature>/
│       ├── containers/   # Smart components (data fetching, state)
│       └── components/   # Presentational components
├── ui/
│   ├── components/
│   │   ├── common/   # Reusable UI (Button, Card, Accordion)
│   │   └── form/     # Form primitives (Input, Form, PhoneNumber)
│   ├── layouts/      # Layout wrappers (Container, LandingWrapper)
│   └── partials/     # Page sections (Navbar, Footer, Modal, Cta)
├── pages/
│   ├── public/       # Unauthenticated routes
│   └── private/      # Authenticated routes
└── utils/
    ├── hooks/        # Custom hooks and API client
    ├── helpers/      # Pure utility functions (cn)
    ├── providers/    # Zustand store + context
    ├── types/        # Shared TypeScript interfaces
    └── constants.ts  # Shared enums and constants
```

Every directory has an `index.ts` barrel file. Always import from the barrel, never from the file directly (e.g., `import { Button } from 'ui/components/common'`).

## Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| React components | PascalCase | `ResourceCard`, `Hero` |
| Component files | PascalCase | `ResourceCard.tsx`, `Navbar.tsx` |
| Hook files | camelCase, `use` prefix | `useQueryParams.ts`, `useModal` |
| Utility / helper files | camelCase | `className.ts`, `toCurrency.ts` |
| Barrel files | always `index.ts` | `index.ts` |
| Data files | camelCase | `resources.ts` |
| Props interface (simple) | `PROPS` in ALL_CAPS | `interface PROPS { … }` |
| Props interface (complex) | `<Component>Props` | `interface ResourceCardProps { … }` |
| Generic interfaces | PascalCase describing shape | `interface ShowModalArgs { … }` |
| Shared/util types | PascalCase | `type ERROR`, `type ModalSize` |
| Enums | SCREAMING_SNAKE_CASE name, PascalCase members | `enum SIZE { Small = 'sm' }` |
| Enum members | PascalCase | `SIZE.Medium`, `POSITION.TopLeft` |
| Module-level constants | SCREAMING_SNAKE_CASE | `const SIGN_UP_URL`, `const QUERY_OPTIONS` |
| Local variables | camelCase | `const navigate`, `const filtered` |
| Event handlers | `handle` prefix | `const handleCloseModal = () => { … }` |
| Boolean state / props | `is` / `has` prefix | `isAuthenticated`, `isActive` |
| CVA style objects | camelCase, `Classes` suffix | `const buttonClasses = cva(…)` |
| React Contexts | PascalCase, `Context` suffix | `export const ModalContext` |
| Zustand store hook | camelCase, `use` prefix | `const useProvider = create(…)` |
| Route arrays | `ROUTE[]` typed, `Routes` variable name | `const Routes: ROUTE[] = […]` |
| Lazy-loaded page vars | PascalCase matching component | `const ResourceHub = lazy(…)` |

## Code Style

- **Components:** Arrow function components typed as `FC<Props>` or `FC<PropsWithChildren>`. Use named
  exports for all reusable components; default exports for containers and pages only.
- **Props interfaces:** Name them `PROPS` for simple cases, or `<Component>Props` for more complex
  types. Extend HTML element attributes when appropriate:
  `interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonClasses>`.
- **File names:** PascalCase for components (`FirstHome.tsx`), camelCase for hooks and utilities
  (`useQueryParams.ts`, `className.ts`).
- **Line length:** Max 100 characters (ESLint enforced).
- **Semicolons:** Always required (ESLint enforced).
- **No `any`:** `@typescript-eslint/no-explicit-any` is off — use only when genuinely necessary.

## Import Order (ESLint enforced)

```tsx
// 1. React and built-ins
import { FC, useState } from 'react';

// 2. External packages (React ecosystem first)
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// 3. Internal aliases (blank line before each group)
import { Button } from 'ui/components/common';
import { cn } from 'utils/helpers';
```

**Path aliases** (use these instead of relative paths):
| Alias | Resolves to |
|-------|-------------|
| `src` | `src/` |
| `pages` | `src/pages/` |
| `utils` | `src/utils/` |
| `ui` | `src/ui/` |
| `modules` | `src/modules/` |
| `assets` | `src/assets/` |

## Styling

- Use Tailwind utility classes exclusively. Avoid inline styles.
- Use `cn()` from `utils/helpers` for conditional or composed class strings:
  ```tsx
  import { cn } from 'utils/helpers';
  className={cn('base-class', isActive && 'text-primary-base', className)}
  ```
- Use `class-variance-authority` (CVA) for multi-variant components:
  ```tsx
  const buttonClasses = cva(['base', 'classes'], {
    variants: {
      intent: { primary: ['...'], secondary: ['...'] },
      size: { sm: ['...'], md: ['...'] },
    },
    defaultVariants: { intent: 'primary', size: 'sm' },
  });
  ```
- **Color tokens** (use these semantic names, not hex values):
  - Backgrounds: `fill-primary`, `fill-secondary`, `fill-tertiary`, `fill-quarternary`
  - Accent: `primary-base`, `primary-dark`, `primary-light`
  - Muted: `secondary-base`, `secondary-dark`
  - Cards: `card-primary`, `card-secondary`, `card-tertiary`
  - Text: `title`, `content`, `placeholder`, `disabled`
  - Status: `success-base`, `warning-base`, `danger-base`

## Components

### UI Components

When building a new reusable component, follow the Button pattern:
- Define variants with CVA
- Accept `className` prop and spread it last via `cn()`
- Destructure only the props you use; spread the rest via `...props`

### Form Components

- Use `<Form>` with a Zod schema and `onSubmit` handler. `Form` wraps `react-hook-form` with `zodResolver`.
- Use `<Input>` and `<PhoneNumber>` for fields; they support `size`, `textType`, `label`, `subtext`, `icon`, and `addon` props.
- Access form methods via the render-function pattern if needed:
  ```tsx
  <Form schema={schema} onSubmit={handleSubmit}>
    {(methods) => (
      <>
        <Input {...methods.register('email')} label="Email" />
        <Button type="submit" label="Submit" />
      </>
    )}
  </Form>
  ```

## Routing

Define routes as `ROUTE[]` in the relevant `Routes.tsx` file:
```tsx
const ROUTES: ROUTE[] = [
  { path: '/', index: true, element: () => <Home /> },
  { path: '/about', element: () => <About /> },
];
```

Use lazy imports for page-level components to enable code splitting:
```tsx
const Home = lazy(() => import('modules/landing/Home'));
```

## Data Fetching

Use the `Api` client from `utils/hooks` for all HTTP requests:
```tsx
import { Api } from 'utils/hooks';

const data = await Api.get('/endpoint', { params });
const result = await Api.post('/endpoint', body, {
  transformer: (res) => res.data,
});
```

Use TanStack Query for all server state. QueryClient is exported from `src/main.tsx`.

## State Management

- **Global state:** Zustand via `useProvider` from `utils/providers`. Add new state slices to the existing store.
- **Server state:** TanStack Query (v5 `useQuery` / `useMutation`).
- **Local UI state:** `useState`.
- **Form state:** `react-hook-form` via the `<Form>` component.

## Shared Types

```typescript
// From utils/types/route.ts
interface ROUTE {
  index?: boolean;
  path: string;
  to?: string;
  element?: () => ReactNode;
}

// API error shape
type ERROR = {
  status: 400 | 401 | 403 | 404 | 422 | 429 | 500;
  data?: { message?: string | string[] };
  [key: string]: any;
};
```

## Build & Lint

```bash
npm run start:dev   # Dev server (Vite)
npm run build       # tsc --skipLibCheck && vite build
npm run lint        # ESLint --fix
npm run pretty      # Prettier --write src/**
npm run preview     # Preview production build
```

**After every code change, run `npm run lint` and verify there are zero errors and zero warnings before considering the task complete.** The ESLint config enforces `--max-warnings 0`, so any warning is treated as an error. Common rules to respect:

- Max line length is **100 characters** (`max-len`). Break long strings across multiple lines using array syntax in `cn()` or CVA.
- Import order must follow the defined groups: React built-ins → external packages → internal aliases. A blank line is required between groups.
- No unused variables or imports.
- Semicolons are always required.

Commits must follow **Conventional Commits** (commitlint enforced via Husky).
