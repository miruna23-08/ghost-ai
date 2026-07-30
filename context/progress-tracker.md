# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- In Progress

## Current Goal

- 07-wire-editor-home

## Completed

- **01-design-system**: shadcn/ui installed and configured (Tailwind v4), all 7 UI primitive components added (Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea), lucide-react installed, lib/utils.ts created with cn() helper, dark theme activated via `class="dark"` on <html>
- **02-editor**: Editor chrome shell — `EditorNavbar` (fixed-height top bar, sidebar toggle with PanelLeftOpen/PanelLeftClose icons) and `ProjectSidebar` (overlay, slides from left, Tabs with My Projects/Shared placeholder state, New Project button). Dialog pattern ready via existing `components/ui/dialog.tsx`. `npm run build` passes.
- **03-auth**: Installed `@clerk/ui`, implemented middleware via `proxy.ts`, built Sign-in and Sign-up pages with custom dark theme CSS variables matching Shadcn UI. Updated root routing and EditorNavbar.
- **05-prisma**: Created `Project` and `ProjectCollaborator` models in `prisma/models/project.prisma`, updated `prisma/schema.prisma`, implemented `lib/prisma.ts` cached singleton with `DATABASE_URL` driver branching (Accelerate `prisma+postgres://` vs direct `@prisma/adapter-pg`), applied initial migration `20260725154552_init`, and generated Prisma Client. `npm run build` passes.
- **06-project-apis**: Implemented REST route handlers `GET /api/projects` (list user's projects), `POST /api/projects` (create project with default 'Untitled Project' name), `PATCH /api/projects/[projectId]` (rename/update project with owner check), and `DELETE /api/projects/[projectId]` (delete project with owner check). Enforced Clerk authentication (`401`) and owner authorization (`403`). `npm run build` passes.
- **07-wire-editor-home**: Converted `app/editor/page.tsx` to an async server component fetching owned/shared projects server-side via `lib/projects.ts`. Rewrote `useProjectDialogs` hook to accept initial data, call real REST endpoints (POST/PATCH/DELETE), generate slugs with unique suffixes, navigate to new workspace on create, refresh on rename, and redirect to `/editor` or refresh on delete. Updated `EditorShell` and `ProjectSidebar` to use separate `ownedProjects`/`sharedProjects` props. `npm run build` passes.


## In Progress

- None.

## Next Up

- [Next feature spec after 07-wire-editor-home]

## Open Questions

- None.

## Architecture Decisions

- Using shadcn/ui on Tailwind v4: CSS variables injected into globals.css via `@import "shadcn/tailwind.css"` (no tailwind.config.ts required for theming)
- Dark-only theme: `.dark` CSS variable block is active by default via `class="dark"` on `<html>` element in layout.tsx
- Path alias @/* maps to project root (tsconfig paths)

## Session Notes

- Project uses Next.js 16.2.10, React 19.2.4, Tailwind v4, TypeScript strict mode
- Geist Sans (--font-geist-sans) and Geist Mono (--font-geist-mono) fonts configured in layout.tsx
- components/ui/* must not be modified after generation (per ai-workflow-rules.md)
- `npm run build` passes cleanly after 01-design-system implementation
