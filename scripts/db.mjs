// A small Postgres just for this project, on port 5433. Its files live in .data/postgres.
import { existsSync, mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('..', import.meta.url)), dir = `${root}.data/postgres`
const run = (cmd, args, quiet) => {
  const r = spawnSync(cmd, args, { stdio: quiet ? 'ignore' : 'inherit', env: { ...process.env, LC_ALL: 'en_US.UTF-8' } })
  if (r.error) { console.error(`"${cmd}" was not found. Install Postgres first: brew install postgresql@16`); process.exit(1) }
  return r.status === 0
}
const must = (...a) => run(...a) || process.exit(1)
const on = () => existsSync(dir) && run('pg_ctl', ['-D', dir, 'status'], true)
const cmd = process.argv[2]
if (cmd === 'start') {
  if (!existsSync(dir)) { mkdirSync(`${root}.data`, { recursive: true }); must('initdb', ['-D', dir, '-U', 'freefirst', '-A', 'trust', '-E', 'UTF8', '--locale=C'], true) }
  if (!on()) must('pg_ctl', ['-D', dir, '-w', '-l', `${root}.data/postgres.log`, '-o', '-p 5433 -c listen_addresses=127.0.0.1 -c unix_socket_directories=', 'start'], true)
  run('createdb', ['-h', '127.0.0.1', '-p', '5433', '-U', 'freefirst', 'freefirst'], true)
  console.log('Database is running on port 5433')
} else if (cmd === 'stop') { if (on()) must('pg_ctl', ['-D', dir, '-m', 'fast', 'stop']) }
else if (cmd === 'backup') {
  mkdirSync(`${root}backups`, { recursive: true })
  const file = `${root}backups/freefirst-${new Date().toISOString().slice(0, 16).replace(':', '')}.sql`
  must('pg_dump', ['--no-owner', '-f', file, process.env.DATABASE_URL || 'postgres://freefirst@127.0.0.1:5433/freefirst']); console.log('Saved', file)
} else console.log('Use: start, stop or backup')
