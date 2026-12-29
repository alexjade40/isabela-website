import { motion } from 'framer-motion'
import { ArticleCard, Editorial } from '../components/blocks'
import { Drift, Words } from '../components/motion'
import { education, music } from '../components/FlowerMap'
import { Button, photo, Picture, Reveal, SectionHead, Sprig, TextLink } from '../components/ui'
import { albums, latest, links, socials } from '../data/content'

const ideas = [
  ['Self-directed learning', 'Children follow what they care about, and make agreements they can adjust with an adult they choose.'],
  ['Nature as the setting', 'Land, water and the elements are part of the classroom, shaped by each place and culture.'],
  ['Curiosity and exploration', 'Each child learns at their own pace and in their own direction, without labels.'],
  ['Play and imagination', 'Experimental play is a way into serious ideas.'],
  ['Everyday experience', 'Maths, languages, chemistry and art arrive through real work rather than separate lessons.'],
  ['The whole child', 'Soul, emotion, mind and body are kept together, with emotionally intelligent adults alongside.'],
]
const places = [
  ['The garden', 'Sowing, waiting and measuring bring number, season and patience into one afternoon.', 'garden'],
  ['Water', 'A puddle or a stream opens questions about weather, flow and where rain goes next.', 'water'],
  ['The kitchen', 'Cooking what has been grown is chemistry, arithmetic and care for one another.', 'kitchen'],
]
export default function SpeakingHouse() {
  return <>
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-forest text-ivory">
      <Drift by={50} className="absolute -inset-y-14 inset-x-0"><Picture eager src={photo('speaking-house-hero')} alt="Autumn leaves around rippling water" scene="dawn" ratio="h-full" /></Drift>
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-transparent" />
      <Reveal className="wrap relative pb-16 pt-40"><p className="eyebrow text-gold">Education and creative world</p><h1 className="mt-5 text-6xl sm:text-8xl"><Words text="The Speaking House." delay={0.25} /></h1><p className="mt-6 max-w-2xl font-serif text-2xl italic sm:text-3xl">An exploration of learning, nature, creativity and the world around us.</p></Reveal>
    </section>
    <section className="wrap py-24"><img src={education} alt="The Speaking House: The New Education" className="mx-auto mb-12 w-full max-w-md" /><SectionHead eyebrow="The philosophy" title="A place to learn, shaped around the child">
      <p>The Speaking House is Dr Isabel’s vision for a school, training centre and place of experience for children, parents and the adults who guide them. Adults facilitate; they do not simply deliver a fixed body of knowledge.</p></SectionHead>
      <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{ideas.map(([h, t], i) => <Reveal key={h} delay={(i % 3) * 0.1} className="border-t border-gold pt-5"><h3 className="text-3xl text-forest">{h}</h3><p className="mt-3">{t}</p></Reveal>)}</div>
    </section>
    <section className="bg-white py-24"><div className="wrap"><SectionHead eyebrow="Dr Isabel’s model" title="Education systems and schools">Her own diagram of the personal, emotional, mental and material sides of learning.</SectionHead>
      <Reveal className="mt-12"><img src={photo('speaking-house')} alt="Circular diagram titled Education Systems and Schools, Activating Human Potential, with quarters labelled Personal, Emotional, Mental and Material around Joy and Discovery" width={397} height={499} className="mx-auto w-full max-w-[26rem] shadow-xl" /></Reveal></div></section>
    <section className="bg-[#dde1d1] py-24"><div className="wrap"><SectionHead eyebrow="Outdoors and every day" title="Learning through nature">Three everyday places where a lesson can begin.</SectionHead>
      <div className="mt-14 grid gap-10 md:grid-cols-3">{places.map(([h, t, p], i) => <Reveal key={p} delay={i * 0.12}><div className="group"><Picture src={photo(p)} alt={h} scene={p as 'garden' | 'water' | 'kitchen'} /><h3 className="mt-5 text-3xl text-forest">{h}</h3><p className="mt-2">{t}</p></div></Reveal>)}</div></div></section>
    <section id="resources" className="wrap py-24"><SectionHead eyebrow="Read, watch, listen" title="Articles and resources" />
      <div className="mt-12 grid gap-10 md:grid-cols-3">{latest.map((x, i) => <ArticleCard key={x.url} item={x} delay={i * 0.12} />)}</div>
      <div className="mt-10 flex flex-wrap gap-8"><TextLink to={links.substack}>More on Substack</TextLink><TextLink to="/books#the-speaking-house">The Speaking House book</TextLink></div>
    </section>
    <section id="music" className="relative overflow-hidden bg-forest py-24 text-ivory"><div aria-hidden className="glow right-10 top-10 size-96 bg-terra/30" />
      <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-20 w-full text-gold/50"><path className="wave" d="M0 60C150 10 300 110 450 60S750 10 900 60s200 40 300 0" fill="none" stroke="currentColor" strokeWidth="2" /></svg><div className="wrap relative"><div className="mx-auto mb-12 w-fit rounded-full bg-ivory p-8 shadow-xl"><img src={music} alt="Inspirition: The New Music" className="w-44 sm:w-56" /></div><SectionHead light eyebrow="Music and artistic expression" title="Songs from INSPIRITION">Isabel writes, sings and produces her own music.</SectionHead>
      <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">{albums.map((a, i) => <Reveal key={a.title} delay={i * 0.1}><a href={a.url} target="_blank" rel="noreferrer" className="card-lift group block"><Picture src={a.image} alt={`Artwork for ${a.title}`} ratio="aspect-square" title={a.title} tone="clay" /><h3 className="mt-4 text-2xl">{a.title}</h3><p className="text-sm text-ivory/75">{a.year} · Bandcamp</p></a></Reveal>)}</div>
      <div className="mt-12 flex flex-wrap gap-4"><Button tone="light" to={links.bandcamp}>Bandcamp</Button><Button tone="light" to={links.youtube}>YouTube</Button><Button tone="light" to={links.linktree}>SoundCloud via Linktree</Button></div>
    </div></section>
    <section className="bg-white py-24"><div className="wrap">
      <Editorial eyebrow="The Heavenly Tea" title="Conversations over on Rumble" to={links.rumble} cta="Watch on Rumble" image={
        <a href="https://rumble.com/v4pat4c-part-two-sonja-of-the-tree-of-knowledge-ascension-octaves.html" target="_blank" rel="noreferrer" className="group relative block" aria-label="Watch Part two Sonja of The Tree of Knowledge on Rumble">
          <Picture src={photo('heavenly-tea')} alt="Dr Isabel Aimee Berkeley" scene="tea" ratio="aspect-video" />
          <span aria-hidden className="pulse absolute left-1/2 top-[38%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-xl text-forest transition-transform group-hover:scale-110">▶</span>
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-5 pt-16 text-ivory"><span className="eyebrow text-gold">▶ On Rumble</span><span className="mt-1 block font-serif text-xl sm:text-2xl">Part two: Sonja of ‘The Tree of Knowledge’</span></span></a>}>
        <p>Dr Isabel’s video channel for talks and guests, on being fully yourself, learning and creativity.</p>
      </Editorial></div></section>
    <section className="wrap py-24"><SectionHead eyebrow="Podcast" title="NEW EARTH VISIONS">
      <p>INSPIRITION@The Speaking House is Isabel’s podcast about life and learning, with stories, ideas and a search for peace and joy.</p></SectionHead>
      <div className="mt-8 flex flex-wrap gap-4"><Button to={links.spotify}>Listen on Spotify</Button><Button tone="line" to="https://youtu.be/yuBZTtI8aEc">A guest conversation</Button></div></section>
    <section className="relative overflow-hidden bg-[#e9d9c8] py-24 text-center"><Sprig className="absolute -left-6 bottom-0 h-full text-terra/30" />
      <Reveal className="wrap relative"><h2 className="text-4xl text-forest sm:text-6xl"><Words text="Explore. Discover. Be Inspired." /></h2>
        <div className="mt-9 flex flex-wrap justify-center gap-4"><Button to="/books">The books</Button><Button tone="line" to={links.interiors}>Art for the home</Button><Button tone="line" to={links.website}>inspirition.biz</Button></div>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-7">{socials.map(([n, u], i) => <motion.li key={n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} whileHover={{ scale: 1.08 }}><TextLink to={u}>{n}</TextLink></motion.li>)}</ul></Reveal></section>
  </>
}
