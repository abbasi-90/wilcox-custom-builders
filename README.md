# Wilcox Custom Builders — homepage redesign

A React + Vite + Tailwind CSS 4 rebuild of the Wilcox Custom Builders homepage, based on the Lovable design at https://wilcox-crafted-homes.lovable.app.

Custom home builder in Winter Park, Colorado. Includes the hero, trust bar, services, process, about, testimonials, FAQ, and footer, with GSAP scroll motion in the Botany style.

## Run it

```bash
npm install
npm run dev
```

## Build it

```bash
npm run build
```

Output goes to `dist/` (single file build via vite-plugin-singlefile).

## Deploy

Vercel, framework preset Vite. Build command `npm run build`, output directory `dist`.

## Notes

- Project photography is hosted on the client's Squarespace CDN and referenced by URL, so no local image assets are needed.
- All visible copy is dash free, per the client brief.
