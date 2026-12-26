# Morrow Café

A fictional Portland café website with responsive pages, accessible interactions, and a browser-local sample ordering experience.

- **Live concept:** [morrow-cafe-ashen.vercel.app](https://morrow-cafe-ashen.vercel.app/)
- **Portfolio case study:** [Yantrr Studio / Morrow](https://yantrrstudio.vercel.app/projects/morrow/)
- **License:** Portfolio inspection only. Not an open-source template; see [LICENSE](LICENSE).

![Morrow Café homepage, desktop concept](public/assets/photos/screen.webp)

## What is included

- A responsive, multi-page café storefront, illustrated menu, story, journal, visit information, pickup flow, designer case study and custom 404.
- An interactive product browser with filters, customization, cart quantities and pickup time selection in Portland time.
- Lightweight HTML, CSS, JavaScript and SVG artwork, with carousel, photo deck, native view transitions and reduced-motion support.
- A static generation script; no external package installation is required.

![Menu screen](public/assets/photos/menu-screen.webp)
![Mobile layout](public/assets/photos/mobile.webp)

## Run locally

The already-generated website is in `public/`. For local evaluation, use Node 20+ to regenerate pages and Python 3 to serve the static output. Root-relative URLs and JavaScript modules need a local HTTP server.

```sh
node build.mjs
python3 -m http.server --directory public 3000
```

Open [localhost:3000](http://localhost:3000/). The source is provided only for portfolio inspection, including a temporary local evaluation run; do not republish or reuse it.

## Source map

- `build.mjs`: static page generator
- `src/layout.mjs`: shared shell, landing page, navigation and repeated components
- `src/articles.mjs`: journal content
- `src/graphics.mjs`: SVG artwork
- `src/edges.mjs`: optional ImageMagick 7 tool to regenerate clipping paths from hand photos; precomputed paths are bundled
- `public/assets/data.mjs`: sample product data, prices and navigation
- `public/assets/main.mjs`: client-side cart, time selection, product interactions and motion
- `public/assets/style.css`, `edges.css`: responsive styles and clipping

## Demo boundaries

Morrow is a **design and interaction concept**, not a live café. The brand storytelling, staff, menu, hours and location are illustrative and are not a real business listing. Products and prices are sample data. The sample pickup order generates a ticket within the browser, using the bag stored in localStorage; it does not submit a real order, send a message, save customer names to a backend, collect payment, or provide fulfillment. No API keys, production account configuration or real customer records are included.

## Third-party rights

The fonts Anton, Caveat, Damion and DM Sans retain their own SIL Open Font License 1.1 and copyright notices in `public/assets/fonts/`. Those fonts are not restricted by the portfolio license; any third-party rights remain with their respective owners.
