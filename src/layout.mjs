import { nav, products, money, address, maps } from '../public/assets/data.mjs'
import { stories } from './articles.mjs'
import { sun, arrow, bag, pin, controls, scribble } from './graphics.mjs'
export const cta = (url, text, style = '') => `<a class="cta ${style}" href="${url}">${text}${arrow()}</a>`
export const picture = (file, alt, early = false) =>
  `<img src="/assets/photos/${file}.webp" alt="${alt}" width="760" height="504" ${early ? '' : 'loading="lazy"'}>`
export const product = (
  p,
  index,
  tag = 'h3',
) => `<article class="product" data-type="${p.type.toLowerCase()}">
<a data-item="${p.id}" href="/menu/?item=${p.id}"><div class="pack ${p.id}"><img loading="${index < 4 ? 'eager' : 'lazy'}" width="418" height="418" src="/assets/products/${p.id}.webp" alt=""><span class="plus" aria-hidden="true">+</span></div>
<div class="name"><${tag} class="label">${p.name}</${tag}><span>${money(p.price)}</span></div></a></article>`
export const posts = (tag = 'h3') =>
  `<div class="posts">${stories.map((p) => `<a href="/journal/${p.slug}/"><div class="crop">${picture('news' + p.img, p.alt)}</div><${tag} class="label">${p.title}${arrow()}</${tag}><small>${p.category} · ${p.date}</small></a>`).join('')}</div>`
const links = (slug, includeMenu = true) =>
  nav
    .filter(([path]) => includeMenu || path !== 'menu')
    .map(
      ([path, name]) =>
        `<a href="/${path}/" ${slug.split('/')[0] === path ? 'aria-current="page"' : ''}>${name}</a>`,
    )
    .join('')
const drawer = `<dialog id="drawer" aria-labelledby="sheet-title"><div class="sheet-tools"><button class="close" aria-label="Close dialog">×</button></div><div id="sheet"></div></dialog>`
const header = (slug) => `<a class="skip" href="#main">Skip to content</a>
<header class="bar">
<a class="brand" href="/" aria-label="Morrow Café home">${sun}<span>Morrow</span></a>
<nav aria-label="Main">${links(slug, false)}</nav>
<div class="actions">
<a class="cta order" href="${slug === 'menu' ? '#menu-list' : '/menu/'}"${slug === 'menu' ? ' aria-current="page"' : ''}>Menu &amp; pickup${arrow()}</a>
<button class="bag" aria-label="View bag" aria-haspopup="dialog">${bag}<span class="qty"></span></button>
<button class="hamburger" aria-expanded="false" aria-label="Open navigation"><i></i><i></i></button>
</div>
</header>
<nav id="mobile" aria-label="Mobile" hidden><a href="/">Home</a>${links(slug, false)}</nav>`
const footer = (slug) => `<footer>
<div class="foot-cols">
<div>${sun}<a class="foot-logo" href="/">Morrow</a></div>
<div><small>Come by</small><a href="${maps}">${address}<br>Portland, OR 97202 ${arrow()}</a></div>
<div><small>Open daily</small>Mon–Fri &nbsp;7 am–5 pm<br>Sat–Sun &nbsp;8 am–5 pm</div>
<nav aria-label="Footer">${links(slug)}</nav></div>
<div class="foot-end"><span>© 2026 Morrow Café · Fictional café concept</span><a href="/project/">Design case study ${arrow()}</a><a href="#top">Back to top ${arrow('up')}</a></div>
</footer>`
export const page = (slug, title, desc, body, og = 'shop0') => `<!doctype html>
<html lang="en" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Morrow Café</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title} · Morrow Café"><meta property="og:description" content="${desc}"><meta property="og:image" content="/assets/photos/${og}.webp"><meta name="theme-color" content="#fff2d6">
<link rel="icon" href="/assets/sun.svg"><link rel="preload" href="/assets/fonts/damion.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">${slug ? '' : '<link rel="stylesheet" href="/assets/edges.css">'}
<script type="module" src="/assets/main.mjs"></script></head>
<body class="${slug.split('/')[0] || 'home'}">${header(slug)}<main id="main">${body}</main>${footer(slug)}${drawer}</body></html>`
export const home = () => `
<section class="hero" aria-label="Seasonal drinks" tabindex="0">
<h1>Morrow</h1>
<div class="hands" aria-hidden="true">${[0, 1, 2].map((i) => `<img width="512" height="1024" class="hand hand${i} ${i ? '' : 'current'}" src="/assets/photos/hero${i}.webp" fetchpriority="${i ? 'low' : 'high'}" draggable="false" alt="">`).join('')}</div>
<div class="tagline">
<p>Neighborhood café &amp; bakery in Portland, OR</p>
<a href="${maps}" class="location">${pin}${address}${arrow()}</a></div>
<div class="note">
<a class="special" href="/menu/?item=d0" data-item="d0" aria-live="polite">Honey Oat<br>Latte</a>${scribble}
${controls('drink')}</div>
</section>
<div class="tape" aria-hidden="true"><div>${[
  'Hand-rolled croissants',
  'House espresso',
  'Open daily',
  'Iced matcha',
  'Since 2019',
]
  .map((t) => `<span>${sun}${t}</span>`)
  .join('')
  .repeat(4)}</div></div>
<section class="wrap"><div class="section-top"><h2>Counter favorites</h2>${cta('/menu/', 'Full menu', 'outline')}</div>
<div class="shelf">${[products[3], products[1], products[8]].map((p, i) => product(p, i)).join('')}</div></section>
<section class="feature"><div class="crop">${picture('shop0', 'The striped awning of Morrow Café')}</div><div><h2>It started<br>on Saturdays</h2><p>We sold our first coffees at a market stall with a borrowed espresso machine and a tray of croissants.</p>${cta('/story/', 'Our story', 'paper')}</div></section>
<section class="wrap"><div class="section-top"><h2>From the journal</h2>${cta('/journal/', 'All stories', 'outline')}</div>${posts()}</section>`
export const menu = () => `<section class="wrap first">
<div class="section-top"><h1>Our menu</h1><a class="counter-link" href="/visit/">${pin}<span>Pickup on SE Division<br><small class="hours-now">Open daily</small></span></a></div>
<div id="menu-list" class="filters" role="group" aria-label="Filter menu">${['All', 'Coffee', 'Bakery', 'Tea'].map((n, i) => `<button aria-pressed="${!i}" data-category="${n.toLowerCase()}">${n}</button>`).join('')}<small id="found" aria-live="polite">15 items</small></div>
<div class="shelf catalogue">${products.map((p, i) => product(p, i, 'h2')).join('')}</div>
<p class="fine">All food and drinks are prepared in a shared kitchen. Ask the team about allergies before ordering.</p></section>`
