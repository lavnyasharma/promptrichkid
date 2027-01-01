# FreeFirst

Free AI tools, and free swaps for the apps people pay for.

| Folder | What it is |
| --- | --- |
| `frontend/` | The website people see |
| `backend/` | The CMS, where you change everything on the website |
| `brand/` | Logos, favicons, mascot and social pictures. The only place to change them |
| `scripts/` | Setup, local database, and copying brand files |

## Run it on your computer

You need Node 22 or newer, pnpm, and Postgres (`brew install postgresql@16`).

```bash
pnpm install
```

First time only. It makes the settings files and loads the starting content:

```bash
pnpm run setup
```

Then, every time:

```bash
pnpm dev
```

- Website: http://localhost:3000
- CMS: http://localhost:3001/magic (only the email in `ADMIN_EMAIL`, in `backend/.env`, can have a login)

## Everyday jobs

| I want to | Do this |
| --- | --- |
| Add a tool | CMS, Tools, Create New, Publish |
| Work on something privately | Save Draft. It stays off the website until you press Publish |
| Undo a change | Open the entry, Versions, pick an older one, Restore |
| Move or hide a home page section | CMS, Home page |
| Change the menus | CMS, Menus |
| Make a new page | CMS, Pages, Create New |
| Put a reel on the site | CMS, Reels, paste the Instagram link |
| Read what people sent | CMS, Messages |
| Change a logo | Replace the file in `brand/`, then run `pnpm brand` |
| Save a copy of all content | `pnpm db:backup` |

How it all fits together, and how to put it online for free: [ARCHITECTURE.md](ARCHITECTURE.md).
