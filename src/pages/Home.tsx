import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BookStack } from '../components/BookStack'
import { flower, FlowerMap } from '../components/FlowerMap'
import { Drift, Rise, Words } from '../components/motion'
import { ArticleCard, BookCard, Editorial } from '../components/blocks'
import { Button, photo, Picture, Reveal, SectionHead, Sprig, TextLink } from '../components/ui'
import { latest, links, pick } from '../data/content'

const worlds = [
  ['Books & Publishing', 'A collection of creative works for children and parents, from raindrop adventures to handbooks for home learning.', '/books', 'Browse the catalogue', '', 'water'],
  ['The Speaking House', 'An educational philosophy built around curiosity, nature, play and self-directed learning.', '/speaking-house', 'Step inside', photo('speaking-house'), 'house'],
  ['Music & Artistic Expression', 'Songs, sound, colour and performance. Singing has been with Isabel since before she spoke.', '/speaking-house#music', 'Hear the music', 'https://f4.bcbits.com/img/a1961148798_10.jpg', 'music'],
  ['Ideas & Conversations', 'Articles, podcasts, video discussions and The Heavenly Tea.', '/speaking-house#resources', 'Join the conversation', photo('conversations'), 'talk'],
] as const

export default function Home() {
  return <>
    <section className="relative overflow-hidden"><div aria-hidden className="glow -left-24 top-10 size-[28rem] bg-gold/35" /><div aria-hidden className="glow right-0 top-40 size-[24rem] bg-sage/50" style={{ animationDelay: '-7s' }} />
    <div className="wrap relative grid items-center gap-14 pb-16 pt-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Rise delay={1.1}><p className="eyebrow text-terra-deep">Art • Education • Music • Publishing</p></Rise>
        <h1 className="mt-6 text-5xl text-forest sm:text-7xl xl:text-[5.75rem]"><Words text="Creativity, Nature & the Art of Being." accent="&" delay={1.15} /></h1>
        <Rise delay={1.85}><p className="mt-7 max-w-xl text-lg">An evolving world of stories, ideas, music and learning, created to enliven, encourage and inspire.</p></Rise>
        <div className="mt-9 flex flex-wrap gap-4"><Rise delay={2.05}><Button to="/about">Explore My World</Button></Rise><Rise delay={2.2}><Button to="/books" tone="line">Discover the Books</Button></Rise></div>
        <Rise delay={2.5} className="mt-10 hidden lg:block"><a href="#world" onClick={e => { e.preventDefault(); document.getElementById('world')?.scrollIntoView() }} className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-forest"><span className="cue inline-block text-lg">↓</span>Scroll to explore</a></Rise>
      </div>
      <Drift by={28} className="lg:col-span-5">
      <div className="relative mb-10 pl-6 lg:col-span-5">
        <motion.div className="border border-gold p-3" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 1.3 }}>
          <img src={flower} alt="Watercolour painting of a four-petalled flower from INSPIRITION" width={781} height={781} className="w-full shadow-2xl" />
        </motion.div>
      </div>
      </Drift>
    </div></section>
    <nav aria-label="Areas of work" className="border-y border-forest/25"><ul className="wrap grid grid-cols-2 gap-x-8 lg:grid-cols-4">{worlds.map(([t, , to], i) =>
      <li key={t}><Link to={to} className="group flex items-baseline gap-4 py-6"><span className="font-serif text-lg text-terra-deep">0{i + 1}</span><span className="ul-link font-serif text-xl text-forest">{t}</span></Link></li>)}</ul></nav>
    <section className="bg-white py-24"><div className="wrap">
      <SectionHead eyebrow="Dr Isabel Aimee Berkeley" title="A World of Creativity, Discovery & Inspiration." />
      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <Picture src={photo('at-work')} alt="Dr Isabel Aimee Berkeley at home" scene="studio" note="Photograph to come" className="md:col-span-5" />
        <Reveal className="space-y-5 text-lg md:col-span-6 md:col-start-7 md:self-center">
          <p className="font-serif text-3xl leading-snug text-forest">Singer-songwriter, artist, author, publisher and educator.</p>
          <p>Isabel’s creative journey runs through music, publishing, education, art and storytelling. Each one feeds the others: a song can open a lesson, a garden can start a story.</p>
          <p>INSPIRITION takes its name from “inspirit”: to encourage, to enliven. It is the home for all of that work.</p>
          <TextLink to="/about">Read Isabel’s story</TextLink>
        </Reveal>
      </div>
    </div></section>
    <section className="bg-white py-24"><div className="wrap"><SectionHead eyebrow="Activating human potential" title="One flower, many petals">Choose a petal to step into that part of the work.</SectionHead>
      <div className="mt-14"><FlowerMap /></div></div></section>
    <section id="world" className="wrap py-24"><SectionHead eyebrow="Explore" title="The world of INSPIRITION">Four paths into the work.</SectionHead>
      <div className="mt-16 space-y-20 lg:space-y-28">{worlds.map(([t, text, to, cta, src, tone], i) =>
        <Editorial key={t} title={t} eyebrow={`0${i + 1}`} to={to} cta={cta} flip={i % 2 === 1} image={i === 0 ? <BookStack /> : <Picture src={src} alt={['', 'Dr Isabel’s education model for The Speaking House', 'Artwork for the album ALIGNED', 'Dr Isabel Aimee Berkeley'][i]} scene={tone} ratio="aspect-[4/3]" fit={i === 1 ? 'object-contain bg-[#dde1d1]' : 'object-cover'} />}><p>{text}</p></Editorial>)}
      </div>
    </section>
    <section className="bg-white py-24"><div className="wrap"><SectionHead eyebrow="INSPIRITION Publishing" title="Featured books" />
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{pick('gabriel-the-raindrop', 'milo-teal-book-1-birds-of-a-feather', 'from-duty-to-joy', 'singing-rainbows').map((b, i) => <BookCard key={b.slug} book={b} delay={i * 0.1} />)}</div>
      <div className="mt-12"><Button to="/books" tone="line">See every book</Button></div>
    </div></section>
    <section className="relative overflow-hidden bg-forest py-28 text-center text-ivory lg:py-40">
      <div aria-hidden className="glow left-1/4 top-0 size-[30rem] bg-gold/20" /><Drift by={60} className="absolute -left-8 bottom-0 h-full"><Sprig className="h-full text-gold/40" /></Drift><Sprig className="absolute -right-8 top-0 h-full rotate-180 text-gold/40" />
      <Reveal className="wrap relative max-w-4xl"><p className="eyebrow text-gold">The philosophy</p><h2 className="mt-6 text-5xl sm:text-7xl"><Words text="To Enliven. To Encourage. To Inspire." /></h2>
        <div className="mx-auto my-8 h-px w-24 bg-gold" />
        <p className="mx-auto max-w-2xl text-lg text-ivory/85">Everyone has an inner life full of possibility. INSPIRITION makes room for it, through the arts, through time in nature, and through learning that moves from duty towards joy.</p></Reveal>
    </section>
    <section className="wrap py-24"><SectionHead eyebrow="From The Speaking House" title="Latest work" />
      <div className="mt-12 grid gap-10 md:grid-cols-3">{latest.map((x, i) => <ArticleCard key={x.url} item={x} delay={i * 0.12} />)}</div>
      <div className="mt-10"><TextLink to={links.substack}>All writing on Substack</TextLink></div>
    </section>
  </>
}
