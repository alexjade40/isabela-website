import { motion, type Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Scene, type SceneName } from './scenes'
import { Words } from './motion'

const ease = [0.22, 0.7, 0.25, 1] as const
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const isOut = (to: string) => /^(https?:|mailto:)/.test(to)
function A({ to, className, children }: { to: string; className: string; children: ReactNode }) {
  if (isOut(to)) return <a href={to} className={className} {...(to.startsWith('mailto') ? {} : { target: '_blank', rel: 'noreferrer' })}>{children}</a>
  return <Link to={to} className={className}>{children}</Link>
}
export function Button({ to, children, tone = 'solid' }: { to: string; children: ReactNode; tone?: 'solid' | 'line' | 'light' }) {
  const t = { solid: 'bg-terra-deep text-white hover:bg-forest border-transparent', line: 'border-forest text-forest hover:bg-forest hover:text-ivory', light: 'border-ivory/60 text-ivory hover:bg-ivory hover:text-forest' }[tone]
  return <A to={to} className={`group inline-flex min-h-12 items-center gap-3 border px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ${t}`}>{children}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden /></A>
}
export function TextLink({ to, children, className = 'text-forest' }: { to: string; children: ReactNode; className?: string }) {
  const Icon = isOut(to) ? ArrowUpRight : ArrowRight
  return <A to={to} className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium ${className}`}><span className="ul-link">{children}</span><Icon size={16} aria-hidden />{isOut(to) && !to.startsWith('mailto') && <span className="sr-only">(opens in a new tab)</span>}</A>
}

// Botanical line detail.
export function Sprig({ className = '', leaves = 9 }: { className?: string; leaves?: number }) {
  return <svg viewBox="0 0 200 400" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.1">
    <path d="M100 400C88 300 118 190 98 24" />
    {Array.from({ length: leaves }, (_, i) => {
      const y = 350 - i * (300 / leaves), s = 1 - i / (leaves * 1.5), d = i % 2 ? 1 : -1
      return <g key={i} transform={`translate(101 ${y}) scale(${d * s} ${s})`}><path d="M0 0C24-44 66-52 94-44C82-10 42 8 0 0Z" fill="currentColor" fillOpacity=".12" /><path d="M0 0Q44-18 86-40" /></g>
    })}
    <path d="M98 30C82 14 88 2 100 0C112 8 112 20 98 30Z" fill="currentColor" fillOpacity=".2" />
  </svg>
}
/** Shows a supplied photo or remote image. Falls back to an illustration, or a title card for covers. */
export function Picture({ src, alt, scene = 'dawn', title, note, tone = 'sage', ratio = 'aspect-[4/5]', fit = 'object-cover', eager = false, className = '' }:
  { src?: string; alt: string; scene?: SceneName; title?: string; note?: string; tone?: 'sage' | 'forest' | 'clay'; ratio?: string; fit?: string; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  const frame: Variants = { hide: { opacity: 0, scale: 1.12, clipPath: 'inset(18% 0% 0% 0%)' }, show: { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease } } }
  const card = { sage: 'bg-[#dde1d1] text-forest', forest: 'bg-forest text-ivory', clay: 'bg-[#e9d9c8] text-forest' }[tone]
  return <motion.div className={`relative overflow-hidden ${ratio} ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
    <motion.div variants={frame} className="h-full w-full">
      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] hover:scale-[1.04]">
        {src && !failed ? <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={`h-full w-full ${fit}`} />
          : title ? <div role="img" aria-label={`Title card for ${title}`} className={`@container h-full w-full p-[8%] ${card}`}>
              <div className="flex h-full flex-col justify-between border border-current/40 p-[8%] text-center">
                <span className="text-[6cqw] uppercase tracking-[0.25em]">Inspirition</span>
                <span className="font-serif text-[11cqw] leading-tight [overflow-wrap:anywhere]">{title}</span>
                <Sprig className="mx-auto h-[22cqw] opacity-70" leaves={6} />
              </div></div>
          : <div role="img" aria-label={`Illustration: ${alt}`} className="h-full w-full"><Scene name={scene} /></div>}
      </div>
    </motion.div>
    {note && (!src || failed) && <p className="absolute bottom-0 right-0 bg-ivory/90 px-3 py-1 text-[0.7rem] text-ink">{note}</p>}
  </motion.div>
}
const local = import.meta.glob<string>('../assets/photos/*.jpg', { eager: true, import: 'default' })
export const photo = (name: string) => local[`../assets/photos/${name}.jpg`] ?? `${import.meta.env.BASE_URL}photos/${name}.jpg`

export function SectionHead({ eyebrow, title, children, light = false }: { eyebrow: string; title: string; children?: ReactNode; light?: boolean }) {
  return <Reveal className={`grid gap-6 border-t pt-8 md:grid-cols-12 ${light ? 'border-ivory/30' : 'border-forest/25'}`}>
    <p className={`eyebrow md:col-span-3 ${light ? 'text-gold' : 'text-terra-deep'}`}>{eyebrow}</p>
    <div className="md:col-span-9"><h2 className={`text-4xl sm:text-5xl lg:text-6xl ${light ? 'text-ivory' : 'text-forest'}`}><Words text={title} /></h2>
      {children && <div className={`mt-5 max-w-2xl text-lg ${light ? 'text-ivory/85' : ''}`}>{children}</div>}</div>
  </Reveal>
}
