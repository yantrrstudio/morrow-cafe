import { mkdirSync, writeFileSync } from 'node:fs'
import { page, home, menu, cta, posts, picture } from './src/layout.mjs'
import { stories } from './src/articles.mjs'
import { arrow, sun, controls } from './src/graphics.mjs'
import { address, maps } from './public/assets/data.mjs'
function add(slug, ...content) {
  const dir = 'public/' + slug
  mkdirSync(dir, { recursive: true })
  writeFileSync(dir + '/index.html', page(slug, ...content))
}
writeFileSync('public/assets/sun.svg', sun.replaceAll('currentColor', '#c52c15'))
add(
  '',
  'Coffee & Bakery in Portland, OR',
  'Seasonal drinks, hand-rolled croissants and coffee on Portland’s east side. See our menu and plan a visit.',
  home(),
)
add(
  'menu',
  'Coffee, bakery & tea menu',
  'Explore drinks, milk options, pastries and prices at Morrow. Build a sample pickup bag.',
  menu(),
  'news3',
)
const prints = [
  'A morning at the bar',
  'Rolling tomorrow’s croissants',
  'The window tables',
  'Our corner of Division',
]
add(
  'story',
  'Our story',
  'From a Saturday stall to a neighborhood café on Division Street. Meet the people behind the counter.',
  `
<section class="story-start wrap first">
<div><h1>Our story</h1>
<p class="lead">At our first market, we ran out of cups by ten. The flower stall lent us a stack of theirs.</p><p>Whether you were there for that first Saturday or wandered in today, welcome to Morrow.</p></div>
<div class="deck" tabindex="0" role="group" aria-label="Café photographs">
<div class="prints">${prints.map((p, i) => `<figure style="--z:${i}" aria-hidden="${i !== 0}">${picture('shop' + [1, 2, 3, 0][i], p, true)}<figcaption>${p}</figcaption></figure>`).join('')}</div>
${controls('photograph', 4)}<span class="sr" aria-live="polite">${prints[0]}</span></div>
</section>
<section class="wrap timeline"><div><h2>A few firsts</h2></div>
<div>${[
    [
      '2019',
      'A folding table',
      'Maya borrowed a two-group espresso machine. Eli brought a tray of laminated dough from a shared kitchen. We met our first regulars at the Saturday market.',
    ],
    [
      '2021',
      'A key of our own',
      'We signed a lease for a sunlit corner on SE Division. Friends painted the walls the color of butter. The last thing we carried in was the folding table.',
    ],
    [
      'Today',
      'A second tray',
      'Eli’s team rolls the dough the afternoon before each bake. Maya opens the bar at seven on weekdays. And we always keep an extra sleeve of cups.',
    ],
  ]
    .map(([y, t, p]) => `<article><strong>${y}</strong><div><h3>${t}</h3><p>${p}</p></div></article>`)
    .join('')}</div></section>
<section class="feature"><div class="crop">${picture('shop3', 'Sun streaming across the dining room')}</div><div><h2>Your seat<br>is waiting</h2>${cta('/visit/', 'Plan a visit', 'paper')}</div></section>`,
  'shop1',
)
add(
  'journal',
  'The journal',
  'Recipes, notes from the bakery and neighborhood routes from the Morrow team.',
  `
<section class="wrap first journal-head"><h1>The journal</h1><p class="lead">Recipes, bakery notes and neighborhood finds from our corner of Portland</p></section>
<section class="wrap journal-posts" aria-label="Latest articles">${posts('h2')}</section>`,
  'news3',
)
stories.forEach((story, i) => {
  const next = stories[(i + 1) % stories.length]
  add(
    'journal/' + story.slug,
    story.title,
    story.intro,
    `
<article class="reading">
<div class="opening wrap first"><div><a class="back" href="/journal/">${arrow('w')} Journal</a>
<h1>${story.title}</h1><p>By ${story.author} · ${story.role}</p><small>${story.category} · ${story.date}</small></div>
<div class="crop">${picture('news' + story.img, story.alt, true)}</div></div>
<div class="prose"><p class="lead">${story.intro}</p>${story.sections.map(([head, ...lines]) => `<h2>${head}</h2>${lines.map((line) => `<p>${line}</p>`).join('')}`).join('')}${cta(story.link, story.action)}</div>
</article><a class="next wrap" href="/journal/${next.slug}/"><h2>${next.title}</h2><span>Read next ${arrow('e')}</span></a>`,
    'news' + story.img,
  )
})
const faq = [
  [
    'Can I bring my dog?',
    'Dogs are welcome at our outdoor tables. Service animals are welcome throughout the café.',
  ],
  [
    'Is the café accessible?',
    'The main entrance is step-free. We have movable chairs, space for mobility devices and a single accessible restroom.',
  ],
  [
    'Do I need a reservation?',
    'All tables are first come, first served. Weekday afternoons after two are usually the quietest.',
  ],
  [
    'Are there dairy-free options?',
    'We offer oat and almond milk. Ask the barista about ingredients before ordering. Our bakery and drinks share equipment, so we can’t guarantee an allergen-free order.',
  ],
  [
    'Can I pick up a mobile order?',
    'This website is a design concept. You can build a bag and try the pickup flow, but it won’t send a real order or take payment.',
  ],
]
add(
  'visit',
  'Visit us',
  'Find the café on SE Division, check Portland opening hours, and learn about seating, access and pickup.',
  `
<section class="opening wrap first visit-start"><div><h1>Visit us</h1>
<p class="lead">${address}<br>Portland, OR 97202</p>
<div class="hours-now">Open daily</div><dl><dt>Monday – Friday</dt><dd>7 am – 5 pm</dd><dt>Saturday – Sunday</dt><dd>8 am – 5 pm</dd></dl>
${cta(maps, 'Get directions')}</div><div class="crop">${picture('shop0', 'Red café awning on a tree-lined street', true)}</div></section>
<section class="wrap faq"><div>${sun}<h2>Before<br>you visit</h2></div><div>
${faq.map(([q, a]) => `<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div></section>
<section class="feature"><div class="crop">${picture('news2', 'A bike on a nearby residential street')}</div><div><h2>A morning<br>on Division</h2>${cta('/journal/division/', 'Read the ride guide', 'paper')}</div></section>`,
)
add(
  'pickup',
  'Pickup bag',
  'Review your café bag and select a Portland pickup time. Demo only. No payment or real order.',
  `
<section class="wrap first pickup-wrap"><h1>Your pickup</h1>
<div id="checkout"><noscript>Enable JavaScript to try the order demo.</noscript></div></section>`,
  'news3',
)
add(
  'project',
  'Morrow — Design case study',
  'An independent café identity, interactive menu and pickup prototype. Explore the design process and responsive website.',
  `
<section class="wrap first project-intro"><h1>Morrow Café</h1><p class="lead">A café identity and a pickup experience for Portland’s east side</p>
<div class="scope"><div><small>Project</small>Independent design concept, 2026</div><div><small>Scope</small>Identity, UX, art direction, development</div>${cta('/', 'View website')}</div></section>
<div class="mockup"><img src="/assets/photos/screen.webp" width="1440" height="900" alt="Morrow homepage on desktop"><img src="/assets/photos/mobile.webp" width="390" height="844" alt="Morrow homepage on mobile"></div>
<section class="wrap case-row"><div><h2>Two speeds</h2></div><div><p class="lead">A regular has three minutes before the bus. A first-time visitor wants a reason to linger.</p><p>Both start with a drink. Select the handwritten name to customize it, or stay and flip through the specials. A single menu link in the header serves both visitors. The bag stays within reach as they browse.</p></div></section>
<div class="identity"><div>${sun}<span class="foot-logo">Morrow</span><small>Portland, Oregon</small></div>${picture('news3', 'Café identity on tableware and a paper napkin')}</div>
<section class="wrap case-row"><div><h2>The handoff</h2></div><div><p class="lead">We brought the moment a barista hands over a drink to the homepage.</p><p>The sun mark, a red script and butter-yellow paper carry across the sign, the cups and the menus. The product and café imagery was generated for this concept. CSS silhouettes let the drinks overlap the lettering.</p><p>Swipe, tap the arrows or use the keyboard. Reduced motion switches products in place. On a phone the order controls sit below the photo, clear of the swipe area.</p>${cta('/', 'Try the handoff', 'outline')}</div></section>
<div class="mobile-views">${['menu', 'custom', 'bag'].map((n, i) => `<img src="/assets/photos/${n}-screen.webp" width="390" height="844" loading="lazy" alt="${['Menu on mobile', 'Choosing milk for a latte', 'Reviewing the bag'][i]}">`).join('')}</div>
<section class="wrap case-row"><div><h2>Cup to ticket</h2></div><div><p class="lead">Visitors can order directly from the menu and adjust their drinks in the same window.</p><p>One product list supplies names, descriptions, allergens and prices across the site. A local bag survives page changes, and a time picker uses Portland café hours. The prototype ends with a sample ticket, with no payment or personal information sent to a server.</p>${cta('/menu/', 'Explore the menu')}</div></section>`,
  'news3',
)
writeFileSync(
  'public/404.html',
  page(
    'missing',
    'Page not found',
    'Return to Morrow Café.',
    `<section class="wrap first empty">${sun}<h1>404</h1><p>We couldn’t find that page.</p>${cta('/', 'Back to the café')}</section>`,
  ),
)
