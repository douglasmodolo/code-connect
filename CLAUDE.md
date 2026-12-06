# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Monorepo with two apps that are early scaffolds:

- `apps/web`: React 19 + TypeScript + Vite frontend. It is the only pnpm workspace package (`pnpm-workspace.yaml`).
- `apps/api`: Spring Boot 4 (Java 25, Maven wrapper) backend with Spring MVC, Data JPA, Validation and Flyway on PostgreSQL. Package root is `br.com.codeconnect.api`. It is **not** a pnpm package; the root `package.json` scripts `cd` into it and call `./mvnw`.

## Language

- **All code is written in English:** identifiers (components, functions, variables, props, classes), design tokens, file and folder names (including assets), routes and URIs, database tables and columns, and test descriptions.
- **Everything the user sees is written in Brazilian Portuguese (pt-BR):** screen text, labels, placeholders, validation and error messages (including API messages shown to the user), page titles and image `alt` text.
- Code comments and commit messages are also written in Portuguese (see "Git" below for the commit format).

## Commands

Run from the repo root. Node 22 is required (`.nvmrc`, `engines: >=22 <23`); the package manager is pnpm.

```bash
pnpm install          # install web dependencies
pnpm web:dev          # Vite dev server
pnpm web:build        # tsc -b && vite build (type-check happens here)
pnpm web:lint         # oxlint (config: apps/web/.oxlintrc.json)
pnpm web:test         # vitest run (one-off); `pnpm --filter web test:watch` for watch mode
pnpm web:preview

pnpm api:dev          # ./mvnw spring-boot:run
pnpm api:build        # ./mvnw package -DskipTests
pnpm api:test         # ./mvnw test

pnpm db:up | db:down | db:logs   # Postgres via docker compose
```

Single backend test (from `apps/api`):

```bash
./mvnw test -Dtest=ApiApplicationTests
./mvnw test -Dtest=ApiApplicationTests#contextLoads
```

Single frontend test file / test name:

```bash
pnpm --filter web test src/components/atoms/Button/Button.test.tsx
pnpm --filter web test -t "test name"
```

## Database and Docker

- Postgres 17 is defined in the root `compose.yaml` (db/user/password all `codeconnect`, port 5432).
- The API uses `spring-boot-docker-compose` pointed at `../../compose.yaml` with `lifecycle-management=start-only`: running the API (or its tests) starts the Postgres container automatically and derives the datasource from it. There is no explicit `spring.datasource.*` config. Docker must be running for `api:dev` and `api:test`.
- Tests deliberately set `spring.docker.compose.skip.in-tests=false` (`apps/api/src/test/resources/application.properties`), so `@SpringBootTest` tests hit the real compose Postgres, not an embedded DB.
- Schema changes go in Flyway migrations under `apps/api/src/main/resources/db/migration/` (currently empty), named `V<n>__<description>.sql`.

## Frontend (`apps/web`)

### Atomic Design

Components are organized by Atomic Design level under `src/components/`:

- `atoms/`: smallest building blocks with no dependency on other components (Button, Input, Label, Icon).
- `molecules/`: small groups of atoms with one purpose (FormField = Label + Input + error message).
- `organisms/`: larger sections made of molecules/atoms (Header, LoginForm, PostList).
- `templates/`: page layouts that position organisms, with no real data.
- `pages/` (in `src/pages/`): templates filled with real data, state and API calls; these are what routes render.

A component may only import from its own level or lower levels (an atom never imports a molecule). Data fetching and app state belong in pages (or hooks used by pages), not in atoms/molecules, which receive everything through props. Each component lives in its own folder with its test next to it, e.g. `src/components/atoms/Button/Button.tsx` + `Button.test.tsx`.

### Styling

Styling uses Tailwind CSS utility classes in the JSX. Don't add per-component `.css` files or CSS-in-JS; global styles and theme tokens go in `src/index.css`. Tailwind v4 runs through the `@tailwindcss/vite` plugin (no `tailwind.config.js`; theme customization uses `@theme` in `src/index.css`, which starts with `@import "tailwindcss"`). The Vite template's `App.css` and the custom CSS variables in `index.css` are leftover scaffold.

### Tests

Every component must have a test covering its essential usage: it renders with its main props, and its main interaction does what it should (e.g. a Button calls `onClick`). Test behaviour through what the user sees (roles, text, labels), not implementation details. A new or changed component is not done without its test.

Stack: Vitest (configured in the `test` block of `vite.config.ts`, `jsdom` environment) + React Testing Library + `@testing-library/user-event` + `@testing-library/jest-dom` matchers. Vitest globals are off, so import `describe`/`it`/`expect` from `vitest`; `src/test/setup.ts` registers the jest-dom matchers and runs RTL `cleanup` after each test. Use `userEvent.setup()` for interactions instead of `fireEvent`.

### Tooling notes

- Linting is oxlint (not ESLint). TypeScript is ~7.0 with strict-ish flags in `tsconfig.app.json` (`noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `verbatimModuleSyntax`), so use `import type` for type-only imports and avoid enums/namespaces/parameter properties.
- No dev proxy to the API is configured in `vite.config.ts` yet.

## Backend (`apps/api`): REST rules

The API must follow REST principles. `HelloController` (`GET /` returning plain text) is scaffold and doesn't follow these rules.

- **Resources, not actions:** URIs are plural nouns identifying resources, in kebab-case, with no verbs: `/users`, `/users/{id}`, `/users/{id}/posts`. Never `/getUser` or `/users/create`. Keep nesting to one level; beyond that, use query parameters or a top-level resource.
- **HTTP methods with their semantics:**
  - `GET` reads and never changes state (safe, idempotent).
  - `POST` on a collection creates a resource.
  - `PUT` replaces the whole resource (idempotent); `PATCH` updates part of it.
  - `DELETE` removes it (idempotent).
- **Status codes:**
  - `200 OK` for reads/updates that return a body.
  - `201 Created` + `Location` header pointing at the new resource for creations, with the created resource in the body.
  - `204 No Content` for successful `DELETE` (and updates that return no body).
  - `400 Bad Request` for malformed input or Bean Validation failures.
  - `401`/`403` for missing authentication / lacking permission.
  - `404 Not Found` for a missing resource.
  - `409 Conflict` for state conflicts (duplicate unique field, etc.).
  - `422 Unprocessable Content` for valid input that breaks a business rule.
  - Never return `200` with an error in the body.
- **Errors:** use RFC 9457 Problem Details (`application/problem+json`, Spring's `ProblemDetail`/`ErrorResponseException`) produced by a central `@RestControllerAdvice`, never ad-hoc error bodies or stack traces.
- **Representations:** JSON with camelCase fields. Controllers receive and return DTOs (Java `record`s), never JPA entities. Validate request DTOs with Bean Validation (`@Valid` + constraints).
- **Collections:** support pagination, filtering and sorting via query parameters (`?page=0&size=20&sort=createdAt,desc`, `?status=active`), returning a paginated response with total/page metadata. Never return unbounded lists.
- **Stateless:** each request carries everything needed to process it (e.g. a token in `Authorization`); no server-side session state.
- **Layering:** controller (HTTP mapping only) → service (business rules, transactions) → repository (Spring Data JPA). Controllers contain no business logic.

## Git

### Branches

Every implementation must have its own branch; never implement directly on `main`. Create the branch before changing any file, named `<type>/<scope>-<short-description>` in English, with the same types and scopes as the commits (e.g. `feat/web-login`, `fix/api-user-not-found`).

### Commits

Both apps use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <description>`.

- Types: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`, `chore`, `revert`.
- Scope is the app touched: `web`, `api`, or `db` (compose/migrations-only changes). Omit the scope for repo-wide changes.
- Description in Portuguese, imperative/present tense, lowercase, no trailing period, e.g. `feat(web): adiciona átomo Button`, `fix(api): retorna 404 quando usuário não existe`.
- Breaking changes: `!` after the type/scope (`feat(api)!: ...`) and a `BREAKING CHANGE:` footer.
- One logical change per commit; don't mix `web` and `api` changes in one commit unless they belong to the same feature.
