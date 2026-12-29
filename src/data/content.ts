// All copy sources and external links live here. Checked 28 December 2026.
const SHOP = 'https://inspiritionpublishing.myshopify.com'
export const links = {
  shop: SHOP, allBooks: `${SHOP}/collections/all`,
  childrenShop: `${SHOP}/collections/children-collection`, parentsShop: `${SHOP}/collections/parents-collection`,
  consulting: `${SHOP}/collections/inspirition-consulting`, interiors: `${SHOP}/collections/inspirition-interior-design`,
  substack: 'https://drisabelaimee.substack.com/',
  rumble: 'https://rumble.com/c/INSPIRITIONTheHeavenlyTea',
  linktree: 'https://linktr.ee/drisabelaimee',
  website: 'https://www.inspirition.biz/',
  youtube: 'https://www.youtube.com/@INSPIRITION',
  bandcamp: 'https://inspirition.bandcamp.com/',
  spotify: 'https://open.spotify.com/show/1XvG6cEWTjg7MKUFdFv8yq',
  instagram: 'https://www.instagram.com/inspirition.thespeakinghouse/',
  facebook: 'https://www.facebook.com/inspiritionspeakinghouse',
  tiktok: 'https://www.tiktok.com/@dr.isabelaimee',
  x: 'https://twitter.com/isabelaimee',
  linkedin: 'https://www.linkedin.com/in/drisabelaimee123/',
  email: 'mailto:isabelaimee@icloud.com',
}
// SoundCloud and Pinterest addresses could not be verified, so they are not listed. Add them here.
export const socials: [string, string][] = [
  ['Instagram', links.instagram], ['YouTube', links.youtube], ['Facebook', links.facebook], ['TikTok', links.tiktok],
  ['X', links.x], ['LinkedIn', links.linkedin], ['Bandcamp', links.bandcamp], ['Spotify', links.spotify], ['All links', links.linktree],
]
export type Book = { slug: string; title: string; category: 'children' | 'parents'; image: string; url: string; blurb: string }
const book = (slug: string, title: string, category: Book['category'], file: string, blurb: string): Book => ({
  slug: slug.startsWith('the-speaking-house-building') ? 'the-speaking-house' : slug, title, category, blurb,
  url: `${SHOP}/products/${slug}`, image: `${SHOP}/cdn/shop/files/${file}&width=533`,
})
const cover = (id: string, v: number) => `${id}-front-shortedge-384.jpg?v=${v}`
export const books: Book[] = [
  book('gabriel-the-raindrop', 'Gabriel The Raindrop', 'children', cover('956vygn', 1744387927), 'An illustrated journey through the water cycle, following a raindrop who falls to Earth and finds the way home.'),
  book('milo-teal-book-1-birds-of-a-feather', 'Milo & Teal Book 1: Birds of a Feather', 'children', cover('846mw9p', 1744205560), 'Two children on the planet Zog discover that their enthusiasm for life might help the future of Earth.'),
  book('milo-teal-book-2-vibration-works', 'Milo & Teal Book 2: Vibration Works', 'children', cover('p6gmje9', 1744208264), 'Brother and sister Milo and Teal talk with animals, build treehouses and explore kinder ways of living with the planet.'),
  book('milo-teal-book-3-how-to-transition', 'Milo & Teal Book 3: How To Transition', 'children', cover('576q2g7', 1744204999), 'A novella for children and teenagers about looking at environmental problems and imagining solutions.'),
  book('elphie-the-fae-first-contact', 'Elphie the Fae & First Contact', 'children', cover('656kgk9', 1744055662), 'Meet Elphie, a fae from the inner earth, in short conversations about big subjects told as stories.'),
  book('elphie-the-fae-birthday-wishes', 'Elphie the Fae & Birthday Wishes', 'children', cover('576qr58', 1744204633), 'Elphie explains how birthdays are celebrated in her realm, where wishes sit at the heart of the day.'),
  book('elphie-the-fae-the-crystal-communications', 'Elphie the Fae & The Crystal Communications', 'children', cover('2m4nkwv', 1744204737), 'Elphie introduces the Crystal Beings Freyta and Ferdie, who live deep in the Earth and share their secrets.'),
  book('clessidra-turnabout-the-upside-downers', 'Clessidra Turnabout & The Upside-Downers', 'children', cover('kvkgypm', 1744204881), 'A short fairytale about colour, nature and a girl whose natural magic meets her very different neighbours.'),
  book('the-speaking-house-building-our-new-earth-schools-for-the-children-of-the-world', 'The Speaking House: Building Our New Earth Schools For the Children of the World', 'parents', cover('rmr5k9k', 1765889143), 'The learning ethos behind The Speaking House, drawing on decades of research and practice.'),
  book('the-speaking-house-audiobook', 'The Speaking House – Audiobook', 'parents', 'Screenshot2025-12-16at21.18.54.png?v=1766263082', 'The audio edition of The Speaking House.'),
  book('from-duty-to-joy', 'From Duty to Joy', 'parents', cover('p6gmd9m', 1744204838), 'A handbook for parents and educators on creating and caring for places where children want to learn.'),
  book('new-earth-mamas-how-to-build-your-own-homeschool-curriculum-pdf', 'How to Build Your OWN HOMESCHOOL CURRICULUM', 'parents', cover('zmy55wy', 1752955054), 'Design a study plan with your child, shaped by their interests, temperament and way of learning.'),
  book('activating-the-bridge-to-your-childs-soul-guidance', "Activating The Bridge To Your Child's Soul Guidance", 'parents', cover('m2y45ee', 1747570331), 'Ways to give children a voice through drawing, music and role play, while keeping clear boundaries.'),
  book('the-source-energy-guide-to-your-creativity', 'The Source Energy Guide to Your Creativity', 'parents', cover('q6k4yqz', 1744630572), 'A step-by-step guide to finding your creativity, waking it up and keeping it going.'),
  book('singing-rainbows', 'Singing Rainbows', 'parents', cover('nv7edmk', 1744635382), 'A holistic guide to the singing voice, from breathing and overtones to performance. Second edition.'),
  book('brave-souls', 'BRAVE SOULS', 'parents', cover('7k65n6v', 1744290930), 'For actors ready to move from dreaming to doing, with a focus on feelings and emotional intelligence.'),
  book('elphie-the-great-turbulence-conversations-with-an-inner-earth-ant-being', 'Elphie: The Great Turbulence. Conversations with an Inner Earth Ant-Being', 'parents', cover('959yp6q', 1755179110), 'Conversations the author describes having with Elphie, on the inner earth and a time of great change.'),
]
export const pick = (...s: string[]) => s.map(x => books.find(b => b.slug === x)!)
export type Item = { kind: string; title: string; date?: string; excerpt: string; url: string; cta: string; image?: string }
export const latest: Item[] = [
  { kind: 'Podcast', title: 'The Speaking House: from vision to build', date: 'September 2026', excerpt: 'An invitation to a place that grows children into adults who can stand in their own lives.', url: 'https://open.spotify.com/episode/6eKQIOIDvcWG9JEZ09klpg', cta: 'Listen on Spotify' },
  { kind: 'Article · paid post', title: 'LOVE- and how to REGAIN it', date: '20 June 2024', excerpt: 'On what love is, beginning with how each of us was first greeted as a baby.', url: 'https://drisabelaimee.substack.com/p/love-and-how-to-regain-it', cta: 'Read Article', image: 'https://substackcdn.com/image/fetch/w_1200,h_675,c_fill,f_jpg,q_auto:good/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8e6539b3-ef12-436a-bb50-75ff4205082d_1836x1836.png' },
  { kind: 'Video conversation', title: 'Conversations with a Fae & Pioneering A Nature Based Education System', excerpt: 'Dr Isabel joins the Being Human Now show.', url: 'https://youtu.be/yuBZTtI8aEc', cta: 'Watch on YouTube' },
]
export const albums = [
  ['ALIGNED', '2013', 'album/aligned', 'a1961148798'],
  ['My Dear Sweet Stranger', '2011', 'album/my-dear-sweet-stranger', 'a1218764345'],
  ['TRUTH TELLING', '2008', 'album/truth-telling', 'a0021410564'],
  ['Christmas Creed', 'Single, 2013', 'track/christmas-creed', 'a0494806155'],
].map(([title, year, path, art]) => ({ title, year, url: links.bandcamp + path, image: `https://f4.bcbits.com/img/${art}_7.jpg` }))
