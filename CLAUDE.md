# portfolio

Mauro Kraus's portfolio for front-end roles: a 3D gallery that visitors walk through, with software projects and paintings on the walls. It's served at maurokraus.com until the art shop launches there, and then it moves to a subdomain.

Stack: Vite, React, TypeScript, React Three Fiber, GSAP, Vitest. Hosting: Firebase Hosting, project `maurokraus-dc0f4`.

## Hard rules

- **No npm code runs on the Mac.** Never run `npm`, `pnpm`, `npx`, `node`, `vite` or `tsc` directly. Run everything in the container:
  `docker compose run --rm -T dev corepack pnpm <command>`.
  Why: the Mac also holds the logins of Mauro's client, and the container sees only this folder.
- **No `firebase` or `gcloud` from this folder.** The CLIs on the Mac are logged in to the client's projects. Deploys happen only in GitHub Actions (`.github/workflows/ci.yml`), on push to `main`.
- **GitHub account:** `krsmauro`, through `GH_CONFIG_DIR=~/.config/gh-krsmauro` (set in `.claude/settings.local.json`, and in this repo's git credential helper).
- **New dependencies wait 7 days** after release (`pnpm-workspace.yaml`). Install scripts of dependencies are blocked. Don't loosen either without asking.
- **No AI attribution** in commits or PRs.

## Commands

| What | Command |
|---|---|
| Dev server, http://localhost:5173 | `docker compose up dev` |
| Typecheck | `docker compose run --rm -T dev corepack pnpm typecheck` |
| Tests | `docker compose run --rm -T dev corepack pnpm test` |
| Build | `docker compose run --rm -T dev corepack pnpm build` |
| Add a package | `docker compose run --rm -T dev corepack pnpm add <name>` |

## Code

Follow the playbook's code skill and its React references. Props are typed with TypeScript, so no `propTypes`. Files aim for 100 lines, never past 150. Decisions such as collisions and camera targets are plain functions with tests; React and Three.js stay at the edges.
