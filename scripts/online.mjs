// Copies everything in the CMS on this computer into an empty online database. Run it once:
//   node scripts/online.mjs
// The address comes from DATABASE_URL in backend/.env.online. It stops if that database already has tables.
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('..', import.meta.url)), stop = (t) => { console.error(t); process.exit(1) }
const read = (f) => Object.fromEntries(readFileSync(root + f, 'utf8').split('\n').filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const from = read('backend/.env').DATABASE_URL, to = process.env.ONLINE_URL || read('backend/.env.online').DATABASE_URL
if (!/^postgres(ql)?:\/\/.+/.test(to || '')) stop('DATABASE_URL is missing in backend/.env.online')
if (to === from) stop('That is the database on this computer')
// The address holds a password, so it goes through the environment, where other programs cannot see it in the process list
const env = (url) => { const u = new URL(url), d = decodeURIComponent; return { ...process.env, PGHOST: u.hostname.replace('-pooler', ''), PGPORT: u.port || '5432', PGUSER: d(u.username), PGPASSWORD: d(u.password), PGDATABASE: u.pathname.slice(1), ...(u.searchParams.get('sslmode') ? { PGSSLMODE: u.searchParams.get('sslmode') } : {}) } }
const run = (cmd, args, url, input) => { const r = spawnSync(cmd, args, { env: env(url), input, encoding: 'utf8', maxBuffer: 2 ** 29 }); if (r.status !== 0) stop(r.stderr || String(r.error)); return r.stdout }
const ask = (url, sql) => run('psql', ['-XAtqc', sql], url).trim()
if (ask(to, "select count(*) from information_schema.tables where table_schema='public'") !== '0') stop('The online database is not empty. Nothing was changed.')
// Old sign-ins and this computer's own table history stay here
const dump = run('pg_dump', ['--no-owner', '--no-acl', '--exclude-table-data=payload_migrations', '--exclude-table-data=users_sessions'], from).replace(/^CREATE SCHEMA public;$/m, '')
const done = readdirSync(root + 'backend/src/migrations').filter((f) => /^\d{8}_\d{6}.*\.ts$/.test(f)).sort().map((f) => `('${f.slice(0, -3)}', 1, now(), now())`)
run('psql', ['-Xq', '-v', 'ON_ERROR_STOP=1', '--single-transaction'], to, `${dump}\ninsert into public.payload_migrations (name, batch, updated_at, created_at) values ${done.join(', ')};\n`)
for (const t of ['tools', 'swaps', 'articles', 'mcp_servers', 'skills', 'pages', 'users']) { const q = `select count(*) from public.${t}`, a = ask(from, q), b = ask(to, q); console.log(t, a, b, a === b ? 'same' : 'DIFFERENT') }
