# OY Web Tech

Live at https://oywebtech.vercel.app

The website of OY Web Tech: Olti Hashani and Yll Ahmeti, Prishtina.

Visitors can drag the sites in the hero, use each one live inside the page (computer or phone size) and write to Olti or Yll on WhatsApp. English and Albanian; add `?lang=sq` to a link to open it in Albanian.

## Run it

```bash
npm install
npm run dev
```

## Add a website

1. Save a screenshot as `public/work/<id>.webp` (1372 x 857).
2. Add an entry with the same `id` to `projects` in `lib/content.ts`.
3. If the site refuses to load inside the viewer, add `noEmbed: true` to it.
4. To show it in the hero as well, give `.tile-<id>` a position in `app/globals.css`.

All text, phone numbers and links are in `lib/content.ts`.

Built with Next.js and deployed on Vercel on every push to `master`.
