'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { copy, toast, useSaved } from '@/lib/browser'

export function SaveButton({ slug, name }: { slug: string; name: string }) {
  const [bag, toggle] = useSaved<string>('ffBag'), on = bag.includes(slug)
  return <button className="save" type="button" aria-pressed={on} aria-label={`${on ? 'Remove' : 'Save'} ${name}`} onClick={() => toast(toggle(slug) ? 'Saved to your Backpack' : 'Removed from your Backpack')}>{on ? 'Saved' : 'Save'}</button>
}
export function BagCount() {
  const [bag] = useSaved<string>('ffBag')
  return <b key={bag.length} className={`count ${bag.length ? 'pop' : ''}`}>{bag.length}</b>
}
export function CopyButton({ text, label = 'Copy', done = 'Copied', className = 'btn small' }: { text: string; label?: string; done?: string; className?: string }) {
  return <button type="button" className={className} onClick={() => copy(text, done)}>{label}</button>
}
export const ShareButton = () => <button type="button" className="btn ghost" onClick={() => copy(location.href, 'Link copied')}>Copy link</button>
export function JumpButton({ to, label }: { to: string; label: string }) {
  return <button type="button" className="chip" onClick={() => document.getElementById(to)?.scrollIntoView()}>{label}</button>
}
export function Toast() {
  const [text, set] = useState(''), [on, show] = useState(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => {
    const f = (e: Event) => { set((e as CustomEvent<string>).detail); show(true); clearTimeout(timer.current); timer.current = setTimeout(() => show(false), 1900) }
    addEventListener('ff-toast', f)
    return () => removeEventListener('ff-toast', f)
  }, [])
  return <div className={`toast ${on ? 'on' : ''}`} role="status" aria-live="polite">{text}</div>
}
export function ReelPlayer({ url, title, children }: { url: string; title: string; children: React.ReactNode }) {
  const [on, play] = useState(false)
  return on ? <iframe src={`${url}/embed`} title={title} allow="autoplay; encrypted-media; fullscreen" /> : <button type="button" className="rl r0" onClick={() => play(true)}>{children}<span className="play" /><span className="vh">Play reel</span></button>
}
export function DownloadButton({ name, text }: { name: string; text: string }) {
  return <button type="button" className="btn" onClick={() => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); a.download = name; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Downloading')
  }}>Download</button>
}
export function Countdown({ date, before, after }: { date: string; before: string; after: string }) {
  const [days, set] = useState<number | null>(null)
  useEffect(() => { const d = new Date(date); set(Math.ceil((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - Date.now()) / 864e5)) }, [date])
  return <p className="lead" style={{ fontSize: '1.2rem', marginBottom: 32, minHeight: '1.6em' }}>{days === null ? '' : days > 0 ? before.replace('{days}', String(days)) : after}</p>
}
export function StartSteps({ steps, doneTitle, doneLine }: { steps: { title: string; line: string; tool: { slug: string; name: string }; prompt: string }[]; doneTitle: string; doneLine: string }) {
  const [days, toggle] = useSaved<number>('ffDays'), finished = steps.length > 0 && steps.every((_, i) => days.includes(i))
  return <>
    <ol className="path">{steps.map((s, i) => {
      const done = days.includes(i)
      return <li key={i} className={done ? 'done' : ''}><span className="day">Day {i + 1}</span><div><h2>{s.title}</h2><p className="muted">{s.line}</p><div className="acts">
        <Link className="btn small" href={`/tools/${s.tool.slug}`}>Use {s.tool.name}</Link>
        {s.prompt && <CopyButton className="btn small ghost" text={s.prompt} label="Copy the prompt" done="Copied. Now paste it into your AI app" />}
        <button type="button" className="save" aria-pressed={done} onClick={() => toggle(i)}>{done ? 'Done' : 'Mark as done'}</button>
      </div></div></li>
    })}</ol>
    {finished && <div className="empty"><h2>{doneTitle}</h2><p className="muted">{doneLine}</p><Link className="btn" href="/tools">Find a tool</Link></div>}
  </>
}
export function MessageForm({ kind }: { kind: string }) {
  const [state, set] = useState<'' | 'sending' | 'sent' | 'failed'>('')
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    set('sending')
    try {
      const r = await fetch('/api/message', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(form)) }) })
      if (!r.ok) throw new Error()
      form.reset(); set('sent')
    } catch { set('failed') }
  }
  return <form className="form" onSubmit={send}>
    {kind === 'Submit a tool' && <><label>Tool name<input name="subject" required maxLength={120} /></label><label>Link<input name="link" type="url" placeholder="https://" required maxLength={500} /></label><label>What does it help with?<textarea name="message" rows={4} required maxLength={3000} /></label><label className="check"><input type="checkbox" name="mine" /> I made this tool or work for the company</label></>}
    {kind === 'Feedback' && <label>What is on your mind?<textarea name="message" rows={5} required maxLength={3000} /></label>}
    {kind === 'Report a mistake' && <><label>What is wrong?<select name="reason"><option>A link does not work</option><option>A price or limit is wrong</option><option>Something on this site is broken</option><option>A tool looks unsafe</option></select></label><label>Which page or tool?<input name="subject" required maxLength={120} /></label><label>Tell us more<textarea name="message" rows={4} maxLength={3000} /></label></>}
    <label>Email, if you want an answer<input type="email" name="email" autoComplete="email" maxLength={200} /></label>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="vh" />
    <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send'}</button>
    <p role="status" className="muted">{state === 'sent' ? 'Thank you. We got it.' : state === 'failed' ? 'That did not work. Please try again in a minute.' : ''}</p>
  </form>
}
