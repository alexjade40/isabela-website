# INSPIRITION website
    npm install
    npm run dev           # local development
    npm run build         # production site in dist/
    npm run build:single  # one-file preview in dist-single/
Deploy dist/ to Netlify or Vercel (route rewrites are included; other hosts need all paths served by index.html).

## Edit content
Links, books, articles and albums: src/data/content.ts. Page copy: src/pages/.

## Before launch
1. Photographs are in src/assets/photos/. Confirm she has rights to the food, garden, water and stream images.
2. Check that every cover and album image loads. They load from the client's Shopify, Bandcamp and Substack;
   for speed and stability, download approved copies into public/ and point content.ts at them.
3. Ask Dr Isabel to confirm the About page facts, which come from her own published material:
   PhD, Marquis Who's Who, great-niece of Rex and Laurence Whistler, residencies and teaching history.
4. Add verified SoundCloud and Pinterest addresses.
5. The newsletter form hands visitors to Substack to finish subscribing. Test it once.
