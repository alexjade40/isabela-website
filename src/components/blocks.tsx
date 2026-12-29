import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useState, type FormEvent } from 'react'
import { links, type Book, type Item } from '../data/content'
import { Picture, Reveal, TextLink, Sprig } from './ui'

export function Editorial({ title, eyebrow, children, to, cta, image, flip = false }:
  { title: string; eyebrow?: string; children: ReactNode; to?: string; cta?: string; image: ReactNode; flip?: boolean }) {
  return <article className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
    <div className={`md:col-span-7 ${flip ? 'md:order-2' : ''}`}>{image}</div>
    <motion.div className="md:col-span-5" initial={{ opacity: 0, x: flip ? -36 : 36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.22, 0.7, 0.25, 1] }}>
      {eyebrow && <p className="eyebrow mb-4 text-terra-deep">{eyebrow}</p>}
      <h3 className="text-3xl text-forest lg:text-5xl">{title}</h3>
      <div className="mt-5 space-y-4">{children}</div>
      {to && <div className="mt-5"><TextLink to={to}>{cta}</TextLink></div>}
    </motion.div>
  </article>
}

export function BookCard({ book, delay = 0, detail = false, onZoom }: { book: Book; delay?: number; detail?: boolean; onZoom?: () => void }) {
  return <Reveal delay={delay} className="h-full">
    <article id={detail ? book.slug : undefined} className="group flex h-full flex-col">
      {(() => {
        const pic = <Picture src={book.image} alt={`Cover of ${book.title}`} ratio="aspect-[3/4]" fit="object-contain" tone={book.category === 'children' ? 'clay' : 'sage'} title={book.title} />
        const box = 'card-lift block w-full bg-white p-5 shadow-[0_18px_40px_-28px_#29302980]'
        return onZoom ? <button type="button" onClick={onZoom} aria-label={`Enlarge cover of ${book.title}`} className={`${box} cursor-zoom-in`}>{pic}</button>
          : <a href={book.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden className={box}>{pic}</a>
      })()}
      <p className="eyebrow mt-5 text-terra-deep">For {book.category}</p>
      <h3 className="mt-2 text-2xl text-forest">{book.title}</h3>
      <p className="mt-1 text-sm italic">Dr Isabel Aimee Berkeley</p>
      <p className="mt-3 grow text-[0.95rem]">{book.blurb}</p>
      <div className="mt-3"><TextLink to={book.url}>View Book<span className="sr-only">: {book.title}</span></TextLink></div>
    </article>
  </Reveal>
}

export function ArticleCard({ item, delay = 0 }: { item: Item; delay?: number }) {
  return <Reveal delay={delay} className="h-full"><article className="card-lift group flex h-full flex-col">
    <Picture src={item.image} alt={`Cover image for ${item.title}`} ratio="aspect-[16/10]" scene={item.kind === 'Podcast' ? 'house' : item.kind.startsWith('Video') ? 'talk' : 'water'} />
    <p className="eyebrow mt-5 text-terra-deep">{item.kind}{item.date && ` · ${item.date}`}</p>
    <h3 className="mt-3 text-2xl text-forest">{item.title}</h3>
    <p className="mt-3 grow">{item.excerpt}</p>
    <div className="mt-2"><TextLink to={item.url}>{item.cta}</TextLink></div>
  </article></Reveal>
}

export function Newsletter() {
  const [email, setEmail] = useState(''), [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); window.open(`${links.substack}subscribe?email=${encodeURIComponent(email)}`, '_blank', 'noopener'); setSent(true) }
  return <section aria-labelledby="news" className="relative overflow-hidden bg-[#dde1d1] py-20">
    <Sprig className="absolute -bottom-10 -right-6 h-80 rotate-12 text-forest/30" />
    <div className="wrap relative grid gap-8 md:grid-cols-2">
      <h2 id="news" className="text-4xl text-forest sm:text-5xl">Stay Connected to the World of INSPIRITION.</h2>
      <div>
        <p className="mb-6 text-lg">Discover new stories, creative ideas, educational reflections and updates.</p>
        <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" className="min-h-12 min-w-0 grow border-b border-forest bg-transparent px-1" />
          <button className="min-h-12 bg-forest px-7 text-sm font-medium text-ivory transition-colors hover:bg-terra-deep">Subscribe</button>
        </form>
        <motion.p key={String(sent)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-sm" role="status">{sent ? 'Substack has been opened in a new tab. Please confirm your subscription there.' : 'You will finish subscribing on Substack. This website does not store your address.'}</motion.p>
      </div>
    </div>
  </section>
}
