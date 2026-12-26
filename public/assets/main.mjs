import { products, money, address } from './data.mjs'
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const animate = (el, frames, duration = 360, options = {}) => {
  if (!reduced.matches)
    return el.animate(frames, { duration, easing: 'cubic-bezier(.22,.82,.3,1)', ...options })
}
const pop = (el) => animate(el, [{ scale: '.8' }, { scale: '1.17' }, { scale: '1' }], 380)
const showUp = (el) =>
  animate(
    el,
    [
      { translate: '0 20px', opacity: 0.1 },
      { translate: '0 0', opacity: 1 },
    ],
    420,
  )
const nav = $('#mobile'),
  burger = $('.hamburger'),
  sheet = $('#sheet'),
  dialog = $('#drawer')
function mobileMenu(open) {
  document.body.classList.toggle('nav-open', open)
  nav.hidden = !open
  burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  burger.setAttribute('aria-expanded', String(open))
  $('main').inert = open
  $('footer').inert = open
  if (open)
    $$('a', nav).forEach((el, i) =>
      animate(
        el,
        [
          { opacity: 0, translate: '0 18px' },
          { opacity: 1, translate: '0 0' },
        ],
        340,
        { delay: i * 40, fill: 'backwards' },
      ),
    )
}
burger.onclick = () => mobileMenu(nav.hidden)
$('.order').addEventListener('click', () => mobileMenu(false))
nav.addEventListener('click', () => mobileMenu(false))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !nav.hidden) {
    mobileMenu(false)
    burger.focus()
  }
})
matchMedia('(max-width:760px)').addEventListener('change', () => mobileMenu(false))
for (const a of $$('.bar nav a')) {
  const text = a.textContent
  a.setAttribute('aria-label', text)
  const row = document.createElement('span')
  row.className = 'roll'
  row.setAttribute('aria-hidden', 'true')
  for (const [i, letter] of [...text].entries()) {
    const s = document.createElement('span')
    s.style.setProperty('--i', i)
    s.textContent = letter
    row.append(s)
  }
  a.replaceChildren(row)
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
    },
    { rootMargin: '0px 0px 30px 0px' },
  )
  for (const el of $$(
    '.section-top,.product,.feature>div+div,.posts a,.timeline article,.case-row>div,.prose h2,.faq details',
  )) {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('reveal')
      observer.observe(el)
    }
  }
}
// The drink handoff and the print stack share keyboard and drag controls.
function carousel(root) {
  const deck = root.classList.contains('deck')
  const cards = $$(deck ? 'figure' : '.hand', root)
  const handle = $(deck ? '.prints' : '.hands', root)
  let current = 0,
    start = null
  const counter = $('.controls b', root)
  if (deck) cards.forEach((el, i) => (el.dataset.layer = i))
  function move(step) {
    const prev = cards[current]
    current = (current + step + cards.length) % cards.length
    const next = cards[current]
    counter.textContent = current + 1
    showUp(counter)
    cards.forEach((c) => c.getAnimations().forEach((a) => a.cancel()))
    if (deck) {
      cards.forEach((el, i) => {
        const z = (i + cards.length - current) % cards.length
        el.dataset.layer = z
        el.style.setProperty('--z', z)
        el.setAttribute('aria-hidden', String(z !== 0))
      })
      $('.sr', root).textContent = $('figcaption', next).textContent
      const frames = [
        { translate: '0px 0px', rotate: '0deg', zIndex: 8 },
        { translate: -step * 65 + '% -10%', rotate: -step * 16 + 'deg', zIndex: 8, offset: 0.5 },
        { translate: -step * 65 + '% -10%', rotate: -step * 16 + 'deg', zIndex: 1, offset: 0.51 },
        { translate: '0px 0px', rotate: '0deg', zIndex: 1 },
      ]
      if (step === 1) animate(prev, frames, 630)
      else animate(next, frames, 630, { direction: 'reverse' })
    } else {
      prev.classList.remove('current')
      next.classList.add('current')
      animate(
        prev,
        [
          { visibility: 'visible', translate: '0 0', rotate: '0deg' },
          { visibility: 'visible', translate: -step * 70 + '% 110%', rotate: -step * 45 + 'deg' },
        ],
        315,
        { easing: 'cubic-bezier(.58,0,.88,.44)' },
      )
      animate(
        next,
        [
          { translate: step * 50 + '% 110%', rotate: step * 36 + 'deg' },
          { translate: '0 0', rotate: '0deg' },
        ],
        490,
        { fill: 'backwards', delay: 170 },
      )
      const special = $('.special', root),
        p = products[current]
      const lines = ['Honey Oat<br>Latte', 'Iced<br>Matcha', 'Hibiscus<br>Cooler']
      special.dataset.item = p.id
      special.href = '/menu/?item=' + p.id
      special.innerHTML = lines[current]
      showUp(special)
      animate($('.scribble path', root), [{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }], 520)
    }
  }
  $$('[data-step]', root).forEach((btn) => (btn.onclick = () => move(Number(btn.dataset.step))))
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    move(e.key === 'ArrowLeft' ? -1 : 1)
  })
  const surface = deck ? handle : root
  surface.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest('a, button')) return
    start = e
    surface.setPointerCapture(e.pointerId)
  })
  surface.onpointermove = (e) => {
    if (start && e.pointerId === start.pointerId && !reduced.matches) {
      const shift = Math.max(-65, Math.min(65, (e.clientX - start.clientX) * 0.38))
      handle.style.translate = shift + 'px 0'
      handle.style.rotate = shift * 0.1 + 'deg'
    }
  }
  surface.onlostpointercapture =
    surface.onpointercancel =
    surface.onpointerup =
      (e) => {
        if (!start || e.pointerId !== start.pointerId) return
        const diff = e.clientX - start.clientX
        start = null
        handle.style.translate = ''
        handle.style.rotate = ''
        if (e.type === 'pointerup' && Math.abs(diff) > 35) move(diff < 0 ? 1 : -1)
      }
}
$$('.hero,.deck').forEach(carousel)
// Product and bag state. No name or order history is written to storage.
const storageKey = 'morrow.bag.v1'
const itemById = (id) => products.find((p) => p.id === id)
const milks = ['Whole milk', 'Oat milk', 'Almond milk']
const readBag = () => {
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return list.filter(
      (x) =>
        itemById(x.id) &&
        [...milks, ''].includes(x.milk) &&
        Number.isInteger(x.count) &&
        x.count > 0 &&
        x.count <= 99,
    )
  } catch {
    return []
  }
}
let bag = readBag()
const subtotal = () => money(bag.reduce((sum, i) => sum + itemById(i.id).price * i.count, 0))
function badge() {
  const count = bag.reduce((n, i) => n + i.count, 0)
  $('.qty').textContent = count || ''
  $('.bag').setAttribute('aria-label', 'View bag, ' + count + ' items')
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(bag))
  } catch {}
  badge()
  pop($('.qty'))
}
const quantity = (n, label) => `<div class="qty-select" role="group" aria-label="${label} quantity">
 <button type="button" data-change="-1" aria-label="Decrease ${label}" ${n <= 1 ? 'disabled' : ''}>−</button><b aria-live="polite">${n}</b><button type="button" data-change="1" aria-label="Increase ${label}" ${n >= 99 ? 'disabled' : ''}>+</button></div>`
const photo = (p) =>
  `<div class="pack ${p.id}"><img src="/assets/products/${p.id}.webp" alt="${p.name}"></div>`
const list = () =>
  `<div class="bag-list">${bag
    .map(({ id, count, milk }, i) => {
      const p = itemById(id)
      return `<div class="line" data-index="${i}">${photo(p)}<div>
 <div class="line-top"><h2>${p.name}</h2><b>${money(p.price * count)}</b></div><div class="milk">${milk}</div>
 <div class="row">${quantity(count, p.name)}<button type="button" class="text-link remove" aria-label="Remove ${p.name}">Remove</button></div></div></div>`
    })
    .join('')}</div><div class="row total" aria-live="polite"><span>Total</span><b>${subtotal()}</b></div>`
const empty = (inDrawer = false) =>
  `<div class="empty">${$('.brand .sun').outerHTML}<h2${inDrawer ? ' id="sheet-title"' : ''}>Your bag is empty</h2><p>Pick a pastry or a drink from the menu to start a sample order.</p><a class="cta" href="/menu/">Explore menu</a></div>`
function openSheet(html) {
  mobileMenu(false)
  sheet.innerHTML = html
  if (!dialog.open) dialog.showModal()
  $('.close').focus({ preventScroll: true })
  dialog.scrollTop = 0
}
$('.close').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientY < r.top) dialog.close()
  }
}
const urlParams = () => new URL(location.href)
function clearItem() {
  const url = urlParams()
  if (url.searchParams.has('item')) {
    url.searchParams.delete('item')
    history.replaceState(null, '', url)
  }
}
dialog.addEventListener('close', clearItem)
function showBag() {
  clearItem()
  if (!bag.length) {
    openSheet(empty(true))
    return
  }
  openSheet(
    `<h2 id="sheet-title">Your bag</h2>` +
      list() +
      `<a class="cta" href="/pickup/">Review pickup</a><p class="fine">Demo only · No payment or real orders</p><button class="text-link more">Continue browsing</button>`,
  )
  if ($('.more')) $('.more').onclick = () => dialog.close()
}
$('.bag').onclick = showBag
function customize(p) {
  const milk = p.milk
    ? `<label>Milk choice<select name="milk">${milks.map((m) => `<option ${m === p.milk ? 'selected' : ''}>${m}</option>`).join('')}</select></label>`
    : ''
  openSheet(`${photo(p)}<div class="item-info"><h2 id="sheet-title">${p.name}</h2>
 <p>${p.description}</p>
 ${p.contains ? `<p class="allergen">Standard recipe contains ${p.contains.toLowerCase()}.</p>` : ''}
 <form>${milk}<div class="row">${quantity(1, p.name)}<button class="cta" type="submit">Add to bag · <span>${money(p.price)}</span></button></div>
 <div class="notice" role="status"></div></form></div>`)
  let n = 1
  const form = $('form', sheet)
  for (const btn of $$('[data-change]', form))
    btn.onclick = () => {
      n = Math.min(99, Math.max(1, n + Number(btn.dataset.change)))
      $('b', form).textContent = n
      $('.cta span', form).textContent = money(p.price * n)
      $('[data-change="-1"]', form).disabled = n <= 1
      $('[data-change="1"]', form).disabled = n >= 99
    }
  form.onsubmit = (e) => {
    e.preventDefault()
    const milk = $('select', form)?.value || ''
    const line = bag.find((l) => l.id === p.id && l.milk === milk)
    if (line && line.count + n > 99) {
      $('.notice', form).textContent = 'Maximum 99 per item.'
      return
    }
    if (line) line.count += n
    else bag.push({ id: p.id, count: n, milk })
    save()
    showBag()
  }
}
function filterMenu(category, animateResults = false) {
  const buttons = $$('[data-category]')
  if (!buttons.length) return
  if (!buttons.some((el) => el.dataset.category === category)) category = 'all'
  buttons.forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.category === category)))
  let n = 0
  $$('.product').forEach((el) => {
    el.hidden = category !== 'all' && el.dataset.type !== category
    if (!el.hidden) {
      if (animateResults) {
        el.classList.add('in')
        animate(
          el,
          [
            { opacity: 0.1, translate: '0 20px' },
            { opacity: 1, translate: '0 0' },
          ],
          390,
          { delay: Math.min(n * 44, 180), fill: 'backwards' },
        )
      }
      n++
    }
  })
  $('#found').textContent = n + ' items'
}
$$('[data-category]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const category = btn.dataset.category
      const url = urlParams()
      if (category === 'all') url.searchParams.delete('category')
      else url.searchParams.set('category', category)
      if (url.href !== location.href) history.pushState(null, '', url)
      filterMenu(category, true)
    }),
)
$$('[data-item]').forEach(
  (el) =>
    (el.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const url = urlParams()
      url.searchParams.set('item', el.dataset.item)
      history.replaceState(null, '', url)
      customize(itemById(el.dataset.item))
    }),
)
function sync() {
  const q = urlParams().searchParams
  filterMenu(q.get('category'))
  const p = itemById(q.get('item'))
  if (p) customize(p)
  else if (dialog.open) dialog.close()
}
window.addEventListener('popstate', sync)
sync()
// All displayed pickup times are local to Portland, regardless of visitor timezone.
const pacific = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
function localInfo(date) {
  const parts = Object.fromEntries(pacific.formatToParts(date).map(({ type, value }) => [type, value]))
  const open = ['Sat', 'Sun'].includes(parts.weekday) ? 480 : 420
  return {
    open,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    date: parts.month + ' ' + parts.day,
  }
}
function displayTime(t) {
  const hour = Math.floor(t / 60)
  return (hour % 12 || 12) + ':' + String(t % 60).padStart(2, '0') + (hour >= 12 ? ' pm' : ' am')
}
function hours() {
  const { open, minutes } = localInfo(new Date())
  const label =
    minutes < open
      ? 'Opens at ' + displayTime(open)
      : minutes < 1020
        ? 'Open now · Until 5 pm'
        : 'Closed · Opens tomorrow'
  $$('.hours-now').forEach((el) => (el.textContent = label))
}
function slots() {
  const now = new Date()
  const times = []
  const noon = new Date(now)
  noon.setUTCHours(20, 0, 0, 0)
  if (localInfo(noon).date !== localInfo(now).date) noon.setUTCDate(noon.getUTCDate() - 1)
  for (let i = 0; i <= 1; i++) {
    const { date, open } = localInfo(new Date(noon.getTime() + 86400000 * i))
    const first = i ? open : Math.max(open, Math.ceil((localInfo(now).minutes + 15) / 15) * 15)
    for (let t = first; t < 1020; t += 15) times.push(date + ' · ' + displayTime(t))
  }
  return times
}
const checkout = $('#checkout')
function renderCheckout() {
  if (!checkout) return
  if (!bag.length) {
    checkout.innerHTML = empty()
    return
  }
  const name = $('#guest')?.value || '',
    slot = $('#time')?.value
  checkout.innerHTML = `<div class="checkout-body"><div>${list()}<a class="text-link" href="/menu/">Add more items</a></div>
 <form><h2>Pickup details</h2><p>${address}<br>Portland, OR 97202</p>
 <label>First name for demo ticket<input name="guest" id="guest" maxlength="32" required pattern=".*\\S.*" placeholder="First name" autocomplete="off"></label>
 <label>Pickup time (Portland)<select id="time" name="time" required><option value="">Choose a time</option>${slots()
   .map((s) => `<option>${s}</option>`)
   .join('')}</select></label>
 <p>This demo won’t send an order or take payment.</p><div role="status" class="notice"></div>
 <button class="cta">Create demo ticket</button></form></div>`
  $('#guest').value = name
  if (slot && slots().includes(slot)) $('#time').value = slot
  $('form', checkout).onsubmit = (e) => {
    e.preventDefault()
    const name = $('#guest').value.trim(),
      time = $('#time').value
    if (!slots().includes(time)) {
      renderCheckout()
      $('.notice', checkout).textContent = 'That time has passed. Please select another.'
      $('#time').focus()
      return
    }
    const lines = bag
      .map(
        (i) =>
          `<div class="row"><span>${i.count} × ${itemById(i.id).name} ${i.milk ? '· ' + i.milk : ''}</span><b>${money(itemById(i.id).price * i.count)}</b></div>`,
      )
      .join('')
    checkout.innerHTML = `<div class="ticket" tabindex="-1">${$('.brand .sun').outerHTML}<h2>Demo ticket</h2><p><strong></strong><br>${time} · Portland</p>${lines}<div class="row total">Total <span>${subtotal()}</span></div><p>Demo complete. No order was placed and no payment was taken.</p><a class="cta" href="/menu/">Back to menu</a></div>`
    $('.ticket strong').textContent = name
    bag = []
    save()
    $('.ticket').focus()
  }
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('.line button')
  if (!button) return
  const index = Number(button.closest('.line').dataset.index)
  const change = button.dataset.change
  if (button.classList.contains('remove')) bag.splice(index, 1)
  else bag[index].count = Math.max(1, Math.min(99, bag[index].count + Number(change)))
  save()
  const inDialog = dialog.open,
    scroll = dialog.scrollTop
  renderCheckout()
  if (inDialog) {
    showBag()
    dialog.scrollTop = scroll
  }
  const line = $$('[data-index]', inDialog ? sheet : checkout)[Math.min(index, bag.length - 1)]
  if (line) {
    const target =
      $(change ? '[data-change="' + change + '"]:enabled' : '.remove', line) || $('.remove', line)
    target.focus({ preventScroll: true })
  } else if (!inDialog) $('a', checkout).focus()
})
function refresh() {
  bag = readBag()
  badge()
  hours()
  renderCheckout()
  if (dialog.open && $('#sheet>.bag-list')) showBag()
}
refresh()
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    mobileMenu(false)
    refresh()
  }
})
window.addEventListener('storage', (e) => {
  if (e.key === storageKey) refresh()
})
setInterval(hours, 60000)
