# How FreeFirst works

```
 You ──► CMS (backend/) ──► Postgres database
              │
              │ "tools changed"          brand/ ──► copied into both apps
              ▼
 Visitors ◄── Website (frontend/)
```

## What happens when you press Publish

1. The CMS checks the entry and saves it.
2. It tells the website which list changed, using a shared secret.
3. The website drops its saved copy of that list and fetches a fresh one.
4. The next visitor sees the change. Nothing has to be rebuilt.

Visitors get saved pages, not the database. That keeps it fast, keeps free plans from filling up, and means the site stays up while the CMS is asleep. As a safety net the site also checks for changes every six hours.

## The parts

| Part | Made with | Where to look |
| --- | --- | --- |
| Website | Next.js, React, TypeScript | `frontend/app` has one folder per address |
| CMS | Payload 3 | `backend/src/collections`, `backend/src/globals` |
| Database | Postgres | `backend/src/migrations` |
| 3D hero | Three.js, Cannon, GSAP | `frontend/components/hero` |

- `frontend/lib/content.ts` is the only file that reads from the CMS.
- The approved design's styles are in `frontend/app/globals.css`.

## What the CMS controls

- **Lists:** tools, free swaps, comparisons, categories, collections, apps, deals, prompts, articles, reels, courses, MCP servers, skills, GitHub finds, on-device AI, motion, videos, inspiration, topics
- **Pages:** every page title and intro, and the full content of pages like About and Privacy, built from blocks
- **Site-wide:** home page text and section order, menus, Start Here, name, footer and social links
- **Inbox:** messages from the website forms

Entries are linked, not copied. Rename a tool once and it changes in every list, article and comparison.

Still in code: the layout, colours, small button labels, and the eight drawn examples on Link previews.

## Safety

- Visitors can only read published entries. Drafts, messages and logins are private.
- The CMS has one owner, set by `ADMIN_EMAIL`. Five wrong passwords lock the login for 15 minutes.
- Forms are checked, limited to a few per person, and have a trap for bots.
- Secrets live in `.env` files, which git ignores.

## Putting it online for free

This is the plan. It has not been done or tested yet.

| Need | Service | Limit to know |
| --- | --- | --- |
| Database and uploaded pictures | Neon, free plan | The database sleeps when unused, so the CMS can be slow to open |
| Website and CMS (two projects) | Netlify, free plan | Monthly credits. If they run out, the site pauses until next month |

Vercel's free plan is for non-commercial use only, so it does not fit once there are ads, sponsors or affiliate links. Netlify's free plan allows commercial use.

Neon says its free plan is for trying things out, not for sites that must never stop. The website keeps saved copies of its pages, so a sleeping database mostly affects the CMS.

1. Make a Neon project. Put its address and the other values from `backend/.env.example` in `backend/.env.online`, which git ignores.
2. Run `node scripts/online.mjs`. It copies all content and your login into the empty online database.
3. In Netlify, add two projects from the same repository: package directory `backend` for the CMS, then `frontend` for the website. The website reads the CMS while it builds, so this order matters. The build settings are in each folder's `netlify.toml`.
4. Give each project the values from its own `.env.online`. Keep `HIDE_FROM_SEARCH=1` on the website until it is ready for Google.
5. Add a storage bucket (`S3_` values) before uploading pictures online.

Online, the CMS refuses to make logins or reset passwords. Do that from your own computer.

After changing what fields the CMS has, run `pnpm --filter backend payload migrate:create`, then `pnpm --filter backend migrate` with the online `DATABASE_URL`.

## Google Analytics and AdSense

Both are off until their IDs are filled in under Site settings in the CMS. Nothing from Google loads before a visitor presses Allow. `/ads.txt` and the AdSense ownership tag appear by themselves once the publisher ID is saved. Ads show on tool, swap and article pages only.

To show personal ads in Europe, the UK and Switzerland, Google needs a consent tool it has certified. Ours is not, so turn on Google's own message in AdSense (Privacy & messaging) before running ads there.
