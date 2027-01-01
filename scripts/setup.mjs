// Makes the private settings files the first time. It never overwrites one that exists.
import { existsSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
const key = () => randomBytes(32).toString('hex')
const at = (p) => new URL(`../${p}`, import.meta.url)
const files = ['backend/.env', 'frontend/.env.local']
if (files.some((f) => existsSync(at(f)))) console.log('Settings files already exist. Left as they are.')
else {
  const shared = key()
  writeFileSync(at(files[0]), `DATABASE_URL=postgres://freefirst@127.0.0.1:5433/freefirst\nPAYLOAD_SECRET=${key()}\nSITE_SECRET=${shared}\nADMIN_EMAIL=\nBACKEND_URL=http://localhost:3001\nFRONTEND_URL=http://localhost:3000\n`, { mode: 0o600 })
  writeFileSync(at(files[1]), `BACKEND_URL=http://localhost:3001\nNEXT_PUBLIC_SITE_URL=http://localhost:3000\nSITE_SECRET=${shared}\n`, { mode: 0o600 })
  console.log('Made backend/.env and frontend/.env.local. Put your email after ADMIN_EMAIL= in backend/.env')
}
