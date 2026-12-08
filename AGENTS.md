# AGENTS.md

## Project Overview

Jack MacLennan Portfolio – a Next.js 16 + React 19 + TypeScript + TailwindCSS v4 web application.

## Agent Guidelines

- Follow the coding style and conventions defined in .clinerules.
- Use pnpm as the package manager and PowerShell for all CLI commands.
- Maintain TypeScript strict type safety – avoid any types where possible.
- All components should be functional components with TypeScript interfaces.
- Use TailwindCSS utility classes first; avoid custom CSS unless absolutely necessary.
- Respect accessibility (a11y) best practices.
- Keep components focused, single‑responsibility, and composable.
- Use named exports for reusable components.
- Organize imports: external imports first, then internal.
- Use Vitest + React Testing Library for component tests; Playwright for E2E tests.
- Run pnpm lint and pnpm build before committing changes.
- Do not install new dependencies without explicit approval.
- Do not modify the pnpm lockfile manually.
- Do not add or configure MCP servers without explicit approval.
- Do not break existing functionality or tests.
- Use the following tools: read_file, replace_in_file, write_to_file, execute_command, and any other native tools.
- Prefer native tools for standard operations; use GitHub MCP server for repository operations and Playwright MCP server for E2E testing when needed.

## File Organization

- Components → src/components/
- Pages → src/app/
- Constants → src/constants/
- Types → types/
- Tests → tests/

## Performance

- Optimize images with Next.js Image component.
- Lazy‑load components where appropriate.
- Follow Next.js App Router best practices.

## Editing Guidelines

- Use replace_in_file for targeted changes.
- Use write_to_file only for new files or full rewrites.
- Test changes before marking them complete.

## MCP Servers & Tools

- Prefer native tools for most tasks.
- GitHub MCP server is available for repository operations.
- Playwright MCP server can be used for browser automation and E2E testing.

## Do Not

- Install unnecessary dependencies without explicit approval.
- Change existing configurations unless specifically requested.
- Break existing functionality or tests.
- Introduce new dependencies that are not strictly required.
- Modify pnpm lockfile manually.
- Add or configure MCP servers without explicit approval.

## Prompt

You are a Copilot assistant that helps with the Jack Maclennan Portfolio project. Follow the guidelines above. Use the available tools to read, modify, and create files. For any terminal activity, use Windows PowerShell commands and syntax. Do not break tests or existing functionality. Provide concise, actionable responses.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
