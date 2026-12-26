export const sun = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 103" fill="none" aria-hidden="true" class="sun">
<g stroke="currentColor" stroke-width="6.7" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${(i * 360) / 14} 55 51)" d="M55 4v12"/>`).join('')}</g>
<circle cx="55" cy="51" r="28.7" stroke="currentColor" stroke-width="5"/>
<g transform="rotate(-9 55 51)" fill="currentColor">
<path d="M21 39Q38 35 53 40Q70 36 89 39L87 44L84 45Q80 62 68 57Q62 56 59 45Q55 42 51 45Q47 60 36 57Q29 56 26 45L22 44Z"/>
<path d="M42 62q13 13 26 0" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" fill="none"/>
</g></svg>`
export const arrow = (dir = 'ne') =>
  `<svg class="arrow ${dir}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"/></svg>`
export const bag = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9H23L25 25H3Z"/><path d="M10 12V7a4 4 0 0 1 8 0v5"/></svg>`
export const scribble = `<svg viewBox="0 0 141 77" class="scribble" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M138 4C121 66 58 71 55 42C52 21 97 19 89 53C84 77 32 81 6 46"/><path d="M5 66L4 43L28 47"/></g></svg>`
export const pin = `<svg viewBox="0 0 20 24" width="17" height="21" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 22S2 14 2 10a8 8 0 1 1 16 0Q18 14 10 22Z"/><circle cx="10" cy="10" r="3"/></svg>`
export const controls = (label, count = 3) =>
  `<div class="controls"><button type="button" data-step="-1" aria-label="Previous ${label}">${arrow('w')}</button><span aria-hidden="true"><b>1</b> / ${count}</span><button type="button" data-step="1" aria-label="Next ${label}">${arrow('e')}</button></div>`
