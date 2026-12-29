import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Menu, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { links, socials } from '../data/content'
import { Newsletter } from './blocks'
import { BackToTop, Progress } from './motion'

const nav = [['Home', '/'], ['About Isabel', '/about'], ['Books & Publishing', '/books'], ['The Speaking House', '/speaking-house']]
const Mark = ({ className = '' }) => <span className={`font-serif text-2xl font-semibold tracking-[0.24em] ${className}`}>INSPIRITION</span>

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => { const f = () => setScrolled(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60); else scrollTo({ top: 0, behavior: 'instant' }) }, [pathname, hash])
  useEffect(() => { if (!open) return; const f = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [open])
  const [veil] = useState(true)
  return <>
    {veil && <div className="veil" aria-hidden><div>{'INSPIRITION'.split('').map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.04}s` }}>{c}</span>)}</div></div>}
    <Progress /><BackToTop /><div className="grain" aria-hidden />
    <button onClick={() => document.getElementById('main')?.focus()} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</button>
    <header className={`sticky top-0 z-40 border-b transition-all duration-500 ${scrolled || open ? 'border-forest/15 bg-ivory/95 shadow-sm backdrop-blur' : 'border-transparent bg-ivory'}`}>
      <div className={`wrap flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-16' : 'h-24'}`}>
        <Link to="/" aria-label="INSPIRITION home" className="text-forest"><Mark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map(([n, to]) => <NavLink key={to} to={to} end className="ul-link relative py-1 text-sm font-medium !bg-bottom-left">{({ isActive }) => <>{n}{isActive && <motion.span layoutId="nav-mark" className="absolute inset-x-0 -bottom-1 h-0.5 bg-terra" />}</>}</NavLink>)}
          <a href={links.email} aria-label="Email Dr Isabel" className="p-2 text-forest hover:text-terra-deep"><Mail size={19} /></a>
        </nav>
        <button className="-mr-2 p-3 text-forest lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{open && <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
        <div className="wrap flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto pb-6">
          {nav.map(([n, to], i) => <motion.div key={to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.07 }}><NavLink to={to} end onClick={() => setOpen(false)} className="block border-t border-forest/15 py-4 font-serif text-3xl text-forest aria-[current=page]:text-terra-deep">{n}</NavLink></motion.div>)}
          <a href={links.email} className="border-t border-forest/15 py-4 text-sm">Contact by email</a>
        </div>
      </motion.nav>}</AnimatePresence>
    </header>
    <motion.main key={pathname} id="main" tabIndex={-1} className="overflow-x-clip outline-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>{children}</motion.main>
    <Newsletter />
    <footer className="bg-forest pb-10 pt-20 text-ivory">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5"><Mark className="text-gold" /><p className="mt-4 max-w-sm text-ivory/80">The creative world of Dr Isabel Aimee Berkeley: stories, ideas, music and learning, made to enliven, encourage and inspire.</p></div>
        {([['Pages', nav], ['Projects', [['Publishing store', links.shop], ['The Speaking House on Substack', links.substack], ['The Heavenly Tea on Rumble', links.rumble], ['inspirition.biz', links.website]]], ['Follow', socials]] as [string, string[][]][]).map(([h, list], i) =>
          <div key={h} className={i === 1 ? 'lg:col-span-3' : 'lg:col-span-2'}><h2 className="eyebrow mb-4 !font-sans text-gold">{h}</h2><ul className="space-y-2 text-sm">
            {list.map(([n, to], k) => <motion.li key={n} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.05 }}>{to.startsWith('/') ? <Link className="ul-link" to={to}>{n}</Link> : <a className="ul-link" href={to} target="_blank" rel="noreferrer">{n}</a>}</motion.li>)}</ul></div>)}
      </div>
      <p className="wrap mt-16 text-xs text-ivory/70">© {new Date().getFullYear()} Dr Isabel Aimee Berkeley · INSPIRITION</p>
    </footer>
  </>
}
