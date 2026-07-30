Build the '/editor/[roomId]' workspace shell with the server-side access checks. No canvas logic yet.

## Access 

'/editor/[roomid]' must be a server component.

Before rendering:

- unauthenticated users redirect to '/sign-in'
- users without project acces see 'AccessDenied'
- non-existent projects also show 'AccessDenied'

Create 'components/editor/access-denies.tsx' with:

- centered layout
- lock icon
- short message
- link back to '/editor'

## Acess Helpers

Create 'lib/project-access.ts' with helpers for:

- getting current Clerk identity: 'userId' + primary email
- checking projects acess by owner or collaborator

## Layout 

Build a full-viewport workspace layout with:

- top navbar showing project name
- navbar actions: share button and AI sidebar tools
- existing 'ProjectSidebar' on the left
- central canvas placeholder with dark backgorund and centered message
- right sidebar placeholder for future AI chat

The canvas area should fill the remaining space.

## Scope

Do not add real canvas logic, Liveblocks, AI chat or sharing behavior yet.

## Check When Done

- '/editor/[roomId]' build successfully
- access helper exists outside the page component
- 'AccessDenied' is used for missing or unauthorized projects
- workspace layout renders with current project context
- no TypeScript errors