const $zeichen = (() => {
// Logo und Zeichen als Vektoren. Die Schrift nimmt die Farbe des Textes an, nur die Gondel bleibt orange.
const SCHRIFT = 'M38.6-30.2L56.1-30.3L60.4-30.6L64.5-31.3L69.7-32.6L74.6-34.5L78-36.2L83.2-39.6L87.8-43.8L90.9-47.6L93-50.7L95.2-55.1L97.3-61.2L98.4-66.4L98.9-71.5L98.7-76.3L98.1-79.6L96.7-83.7L94.8-87.3L92.9-89.8L89.9-92.7L87.3-94.6L83.3-96.7L80-98L73.9-99.4L68.4-99.9L23-100L5.4 0L33.3 0ZM59.4-77L62.3-76.8L64.5-76.3L66.7-75.4L68.5-74L69.9-72.4L70.8-70.4L71.2-68.1L71.1-66L70.2-62.5L68.7-59.5L66-56.7L62.7-54.6L60.1-53.7L56.7-53.2L42.7-53.1L46.9-77ZM173-23.6L123.5-23.6L126.1-38.5L171.8-38.5L175.9-61.3L130.2-61.3L132.8-76.4L182.3-76.4L186.5-100L109.1-100L91.4 0L168.9 0ZM379.1 0L352.4-57L394.9-100L362.6-100L322.4-57.6L329.8-100L301.9-100L284.3 0L312.2 0L316.3-23.2L331.1-38.1L347.2 0ZM428 1.5L435.8 0.7L440.1-.2L445.6-1.8L449.3-3.3L453.9-5.6L457.1-7.7L459.9-10L463.4-13.5L465.6-16.3L467.4-19.4L469-22.7L470.3-26.2L471.5-31.3L471.9-34.9L472-38.2L471.8-40.1L471.2-43.1L469.6-46.9L467.9-49.3L466.7-50.6L464.3-52.7L462-54.2L459.4-55.6L455.8-57.1L452.5-58.2L446.9-59.7L432.6-62.6L428.8-63.7L426.9-64.5L424.4-66.1L423.8-66.7L423.1-68L422.8-69.3L422.8-70.7L423.1-71.9L423.9-73.7L424.6-74.7L425.9-75.9L428.7-77.7L432.7-79.1L434.4-79.4L437.7-79.6L440.7-79.4L443.3-78.8L445.5-77.9L447.4-76.6L448.8-74.9L449.8-73L450.3-70.8L450.3-68.3L475.9-68.3L476.4-73.4L476.2-78L475.6-81.3L474.6-84.3L473.3-87.2L471.1-90.6L469-92.8L466.6-94.8L463.9-96.6L459.7-98.6L456.3-99.7L449.8-101L444.1-101.5L439.6-101.6L433.7-101.2L429.5-100.6L424.1-99.3L420.3-98.1L417.8-97.1L413.2-94.8L408-91.3L405.2-89L401.9-85.5L399.8-82.6L398-79.6L396.5-76.5L395.4-73.2L394.8-70.8L394.2-66.9L394.1-64.3L394.4-60.6L395-58.3L395.8-56.1L396.9-54L398.2-52L399.8-50.2L401.6-48.5L403.6-46.9L405.9-45.5L411.3-43L415.9-41.6L429.6-38.9L434.9-37.5L438.9-36.1L441.2-34.7L442.7-33.2L443.4-32L443.6-30.9L443.5-28.9L442.5-26.4L440.3-24.1L438.7-23L436.9-22.1L435.2-21.5L432.5-20.8L427.3-20.4L424.3-20.6L421.1-21.1L418.4-22.1L416.1-23.6L414.4-25.3L413.7-26.4L412.9-28.3L412.5-30.9L412.6-33.3L386.3-33.3L385.6-27.9L385.6-24.1L386-20.6L386.7-17.3L387.9-14.3L389.4-11.5L391.3-8.9L392.8-7.4L395.3-5.3L398.2-3.5L401.5-1.9L405.1-.7L407.7 0L410.5 0.6L416.5 1.4L424.8 1.6ZM258.2-61.4L239.9-45.8L230.4-58.5L217.1-44.6L206-58L169.9 0L281.9 0L266.7-61.4ZM533.2 0L572.3 0L579.9-.4L585.3-1.2L590.5-2.4L595.4-4.1L600.2-6.2L606.1-9.6L611.6-13.6L616.5-18.3L620.8-23.6L624.6-29.4L627.7-35.8L630-42.6L631.7-49.9L632.6-57.3L632.6-64.2L632.3-67.4L631.8-70.5L631-73.5L630.1-76.4L628.9-79.1L627.5-81.7L626-84.1L624.2-86.4L622.3-88.5L620.2-90.4L615.4-93.8L611.3-95.9L606.9-97.6L602.1-98.8L596.9-99.6L589.5-100L550.9-100ZM574.7-76.9L585.8-76.9L590.5-76.3L595.1-75L597.7-73.6L599.4-72.3L601.2-70.3L602.3-68.5L603.1-66.5L603.9-63.6L604.3-60.2L604.3-57.4L604.1-54.3L603.5-49.9L602.9-46.6L601.8-42.6L600.8-39.8L599.2-36.4L597.4-33.5L595.9-31.5L593.6-29.1L591.7-27.7L589.7-26.4L587.5-25.3L584.3-24.2L581.7-23.6L577-23.1L565.2-23.1ZM705.4 0L709.6-23.6L660-23.6L662.7-38.5L708.4-38.5L712.4-61.3L666.7-61.3L669.4-76.4L718.9-76.4L723-100L645.6-100L628 0Z M259.1-92L250.7-84L239.7-112L210.4-65L218.3-55.4L231.9-69.5L241.9-56.2L256.5-68.6L264.9-68.6Z M562.7-120L562.1-126.4L446.1-116L446.7-109.6Z M178.3 37.2L179.7 37L181.1 36.5L182.2 35.9L183 35.1L183.6 34L183.9 33L184 31.8L183.8 30.6L183 29.2L181.6 28.2L179.8 27.5L176.1 26.6L174.9 26.1L174.2 25.2L174.2 24L174.7 23.3L175.4 22.9L176.3 22.5L177.4 22.4L178.6 22.7L179.6 23.3L180.2 24L180.5 25.2L183.6 25.2L183.5 24.4L183.2 23.2L182.7 22.3L181.9 21.3L180.5 20.4L178.1 19.8L175.2 19.9L173.5 20.5L172.5 21.2L171.8 22L171.2 23.1L170.9 24.1L170.9 25.3L171.1 26.3L171.9 27.7L173.4 28.7L174.9 29.3L178.6 30.2L179.9 30.8L180.7 31.7L180.6 33L180.2 33.7L179.3 34.2L178.3 34.5L177.1 34.5L175.7 34.3L174.6 33.7L173.9 32.6L173.7 31.4L170.5 31.4L170.6 32.5L171.3 34.6L172 35.5L172.9 36.2L174.7 37L177.6 37.3ZM206.1 20L202.1 20L195.2 28.1L195.2 20L191.9 20L191.9 37L195.2 37L195.2 32.2L197.5 29.6L202.4 37L206.2 37L199.6 27.4ZM216.8 20L213.5 20L213.5 37L216.8 37ZM245.5 30.3L247.2 29.2L247.9 28.2L248.4 27.2L248.6 26.1L248.6 24.7L248 22.7L246.6 21.1L245.8 20.7L243.8 20.1L235.8 20L235.8 37L239 37L239 30.9L242.3 30.9L245.4 37L249 37ZM242.4 22.7L243.6 22.9L244.6 23.5L245.2 24.4L245.4 25.5L245.1 27L243.8 28L242.4 28.3L239 28.3L239 22.7ZM259.9 29.8L268 29.8L268 27L259.9 27L259.9 22.8L268.7 22.8L268.7 20L256.7 20L256.7 37L268.7 37L268.7 34.2L259.9 34.2ZM283.8 37.2L285.2 37L286.6 36.5L287.7 35.9L288.5 35.1L289.1 34L289.4 33L289.5 31.8L289.3 30.6L288.5 29.2L287.1 28.2L285.3 27.5L281.6 26.6L280.4 26.1L279.7 25.2L279.8 24L280.2 23.3L280.9 22.9L281.8 22.5L282.9 22.4L284.1 22.7L285.1 23.3L285.7 24L286 25.2L289.1 25.2L289 24.4L288.2 22.3L287.4 21.3L286.1 20.4L283.6 19.8L280.7 19.9L278.6 20.8L277.6 21.6L276.9 22.6L276.5 23.6L276.4 24.6L276.5 25.9L276.8 26.7L277.4 27.7L278.9 28.7L280.4 29.3L284.1 30.2L285.5 30.8L286.2 31.7L286.1 33L285.7 33.7L284.8 34.2L283.8 34.5L282.6 34.5L281.2 34.3L280.1 33.7L279.4 32.6L279.2 31.4L276 31.4L276.1 32.5L276.8 34.6L277.6 35.5L278.5 36.2L280.2 37L283.1 37.3ZM305.7 37.2L307.2 36.9L308.7 36.3L310.1 35.3L311.2 34.1L312 32.6L312.5 31L312.8 29.2L312.7 27.2L312.4 25.4L311.9 24.1L311 22.7L310 21.6L308.7 20.7L307.2 20.1L305.7 19.8L304 19.8L302.4 20.1L301 20.7L299.5 21.7L298.5 22.9L297.6 24.4L297.1 26L296.9 28.8L297.1 30.7L297.4 32.1L298.2 33.6L299.1 34.9L300.3 35.9L301.7 36.7L303.2 37.1L304.8 37.3ZM304.3 34.4L302.4 33.7L301.1 32.3L300.3 30.2L300.2 27.8L300.6 25.6L301.7 23.9L303.2 22.9L305.2 22.6L307.1 23.2L308.5 24.6L309.3 26.6L309.5 28.5L309.2 30.8L308.3 32.7L306.8 33.9L305 34.4ZM330.7 30.2L331.8 29.5L332.6 28.7L333.4 27.1L333.5 25.9L333.5 24.5L333.1 23.2L332.6 22.3L331.5 21.1L330.7 20.7L328.7 20.1L320.7 20L320.7 37L323.9 37L323.9 30.9L327.2 30.9L330.4 37L333.9 37L330.4 30.3ZM327.4 22.7L328.6 23L329.6 23.6L330.2 24.7L330.3 25.9L330.1 26.6L329.6 27.4L328.7 28L327.3 28.3L323.9 28.3L323.9 22.7ZM354.5 22.8L354.5 20L340.8 20L340.8 22.8L346 22.8L346 37L349.2 37L349.2 22.8ZM379.9 37.2L381.3 37L382.7 36.5L383.8 35.9L384.6 35.1L385.2 34L385.5 33L385.6 31.8L385.4 30.6L384.6 29.2L383.2 28.2L381.4 27.5L377.7 26.6L376.5 26.1L375.8 25.2L375.8 24L376.3 23.3L377 22.9L377.9 22.5L379 22.4L380.2 22.7L381.2 23.3L381.8 24L382.1 25.2L385.2 25.2L385.1 24.4L384.3 22.3L383.6 21.4L382.6 20.6L380.4 19.9L378.3 19.7L376.8 19.9L374.6 20.8L373.7 21.6L373 22.6L372.6 23.6L372.5 24.6L372.5 25.7L372.8 26.7L373.8 27.9L375 28.7L376.5 29.3L380.2 30.2L381.6 30.8L382.3 31.7L382.2 33L381.8 33.7L380.9 34.2L379.9 34.5L378.7 34.5L377.3 34.3L376.2 33.7L375.5 32.6L375.3 31.4L372.1 31.4L372.2 32.5L372.9 34.6L373.6 35.5L374.6 36.2L376.3 37L379.2 37.3ZM396.8 20L393.5 20L393.5 37L396.8 37ZM408.4 28.5L408.4 23.9L409.9 28.6L412.9 37L415.6 37L418.7 28.6L420.2 23.7L420.1 37L423.3 37L423.3 20L418.6 20L415.6 28.4L414.3 32.5L413 28.4L410 20L405.2 20L405.2 37L408.4 37ZM457.3 20L454 20L454 37L465.1 37L465.1 34.2L457.3 34.2ZM481.7 20L477.5 20L471.5 37L475 37L476.3 33.1L482.8 33.1L484.1 37L487.7 37ZM478 28L479.6 22.9L481.1 28L481.9 30.5L477.2 30.5ZM502.6 22.8L507.8 22.8L507.8 20L494.1 20L494.1 22.8L499.3 22.8L499.3 37L502.6 37ZM523.7 37.2L525.2 36.9L526.7 36.3L528.2 35.3L529.2 34.1L530 32.6L530.5 31L530.8 29.2L530.7 27.2L530.4 25.4L529.9 24.1L529 22.7L528 21.6L526.7 20.7L525.2 20.1L523.7 19.8L522 19.8L520.4 20.1L519 20.7L517.5 21.7L516.5 22.9L515.7 24.4L515.1 26L514.9 28.8L515.1 30.7L515.5 32.4L516.2 33.6L517.1 34.9L518.3 35.9L519.7 36.7L521.2 37.1L522.8 37.3ZM522.3 34.4L520.4 33.7L519.1 32.3L518.3 30.2L518.2 27.8L518.6 25.6L519.7 23.9L521.3 22.9L523.2 22.6L524.1 22.8L525.1 23.2L526.5 24.6L527.3 26.6L527.5 28.5L527.3 30.4L526.8 31.9L526.3 32.7L524.8 33.9L523 34.4ZM548.4 30.3L550.2 29.1L551.2 27.6L551.5 26.5L551.5 25.1L551.3 23.8L550.9 22.7L549.5 21.1L548.7 20.7L546.8 20.1L538.7 20L538.7 37L542 37L542 30.9L545.3 30.9L548.4 37L551.9 37ZM545.5 22.7L546.6 23L547.6 23.6L548.2 24.7L548.3 25.9L548.1 26.6L547.6 27.4L546.7 28L545.3 28.3L542 28.3L542 22.7ZM439.9 37.2L441.7 36.8L443.2 35.9L444.5 34.7L445.2 33.2L445.6 31.3L445.6 20L442.4 20L442.4 30.8L442.3 31.8L441.8 32.9L440.5 34L439.3 34.4L438 34.4L436.8 34L435.5 32.9L434.9 31.4L434.9 20L431.7 20L431.7 31.3L431.9 32.6L432.8 34.6L434.3 36.1L436.2 37L438.6 37.3Z'
const GONDEL = 'M519.4-121.3L519.1-122.2L518.5-123.1L517.5-123.8L516.4-124L492.1-124L491.2-123.8L490.5-123.3L489.9-122.7L489.5-121.9L489.4-114.7L489.7-113.6L490.5-112.7L492.1-112L500.4-112L500.4-58L488-57.9L486.4-57.3L485.4-56.7L484.2-55.5L483.4-53.9L477.7-29.2L477.5-28L481.5-5L481.8-3.8L482.7-2.2L483.6-1.4L484.5-.7L486.8-0L521.4 0L523.7-.5L525.2-1.4L526.4-2.7L527.1-4.4L531.2-26.8L531.2-28L531.1-29.2L525.3-53.9L524.5-55.5L523.4-56.7L521.9-57.6L520.8-57.9L508.4-58L508.4-112L517.2-112.1L518-112.5L518.7-113.1L519.4-114.7ZM500.6-50L501.6-49.4L502-48.8L502.2-48.2L502.2-29L501.8-27.9L501.1-27.2L500.2-27L485.3-27.1L484.7-27.3L484.1-28.1L483.9-29.2L488-48.4L488.3-49.1L489.1-49.8L489.8-50L500.2-50ZM519.3-49.9L520.2-49.4L520.7-48.4L524.9-29.4L524.7-28.1L524-27.3L522.9-27L508-27.1L506.9-27.9L506.6-29L506.6-48L506.8-48.9L507.5-49.7L508.4-50L518.8-50Z'
const logo = (titel = 'Peakside') => `<svg viewBox="3.37 -128.41 721.68 167.68" role="img" aria-label="${titel}"><path fill="currentColor" fill-rule="evenodd" d="${SCHRIFT}"/><path fill="#FF5433" fill-rule="evenodd" d="${GONDEL}"/></svg>`
const gondel = (klasse = '') => `<svg class="${klasse}" viewBox="476 -125 56.6 126" aria-hidden="true"><path fill="#FF5433" fill-rule="evenodd" d="${GONDEL}"/></svg>`
const GONDEL_PFAD = GONDEL
const z = inhalt => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inhalt}</svg>`
const zeichen = {
  links: z('<path d="M15 5l-7 7 7 7"/>'), rechts: z('<path d="M9 5l7 7-7 7"/>'), beide: z('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', los: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  lupe: z('<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M10.500 8v5M8 10.500h5"/>'),
  zeiger: z('<path d="M9 11V4.500a1.500 1.500 0 0 1 3 0V10l5.500 1.200a2 2 0 0 1 1.500 2.200l-.7 4.600a3.500 3.500 0 0 1-3.400 3H12a4 4 0 0 1-3.300-1.700L5 14.200a1.500 1.500 0 0 1 2.300-1.900z"/>'), sonne: z('<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19"/>'), mond: z('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>'),
  drehen: z('<path d="M4 12c0-2.2 3.6-4 8-4s8 1.8 8 4-3.6 4-8 4"/><path d="M14.500 12.500L11 16l3.500 3.500"/>'), neben: z('<path d="M12 3v18M4 7h5v10H4M20 7h-5v10h5"/>'), zu: z('<path d="M6 6l12 12M18 6L6 18"/>'), gitter: z('<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 3v18M4 7.500l16 9M20 7.500l-16 9"/>'), zurueck: z('<path d="M5 5v5h5"/><path d="M5.500 10a7.500 7.500 0 1 1-1 5"/>'),
}
return { logo, gondel, GONDEL_PFAD, zeichen }
})()

const $seilbahn = (() => {
// Eine kleine Seilbahn aus SVG: Seil mit Durchhang, Stützen und eine Gondel, die beim Anfahren und Bremsen pendelt.
const { gondel } = $zeichen

const ruhe = matchMedia('(prefers-reduced-motion: reduce)'), klemme = (x, a, b) => Math.min(b, Math.max(a, x))
const DURCHHANG = .022      // gleicher Wert wie im Spiel, nur das lange Seil im Menü ist straffer

class Seilbahn {
  /** stuetzen(breite, hoehe) liefert [[x, y, Masthöhe], …] von links nach rechts. */
  constructor(kasten, { gross = 40, stuetzen, tempo = 420, last = 5, hang = DURCHHANG, beiFahrt, griff = '', platz = 130, baut = false } = {}) {
    kasten.classList.add('seilbahn')
    kasten.insertAdjacentHTML('beforeend', `<svg class="seil" aria-hidden="true"><path class="mast"/><path class="kabel"/><path class="offen"/></svg><span class="kabine" aria-hidden="true">${gondel()}${griff ? `<b class="griff">${griff}</b>` : ''}</span>`)
    Object.assign(this, { kasten, gross, planen: stuetzen, tempo, last, hang, beiFahrt, baut, platz, x: 0, v: 0, ziel: 0, w: 0, dw: 0 })
    this.svg = kasten.querySelector('.seil'); this.kabel = this.svg.querySelector('.kabel'); this.offen = this.svg.querySelector('.offen'); this.mast = this.svg.querySelector('.mast'); this.kabine = kasten.querySelector('.kabine'); this.griff = kasten.querySelector('.griff')
    this.kabine.style.height = `${gross}px`; this.kabine.style.width = `${gross * 56.6 / 126}px`
    this.waechter = new ResizeObserver(() => this.masse()); this.waechter.observe(kasten); this.masse()
  }
  masse() {
    const b = this.kasten.clientWidth, h = this.kasten.clientHeight; if (!b) return
    this.svg.setAttribute('viewBox', `0 0 ${b} ${h}`); this.svg.style.width = `${b}px`; this.svg.style.height = `${h}px`; this.st = this.planen(b, h)
    if (!this.baut) this.mast.setAttribute('d', this.masten(() => true)); this.b = b; this.beiMass?.(this); this.malen()
  }
  masten(welche) { return this.st.map(([x, y, m]) => m && welche(x) ? `M${x} ${y}v${m}M${x - 6} ${y + 1.5}h12` : '').join('') }
  /** Seilhöhe an der Stelle x, unter der Last der Gondel. */
  hoehe(x, mitLast = true) {
    const s = this.st; let i = 0; while (i < s.length - 2 && x > s[i + 1][0]) i++
    const [x0, y0] = s[i], [x1, y1] = s[i + 1], l = x1 - x0 || 1, t = klemme((x - x0) / l, 0, 1); let y = y0 + (y1 - y0) * t + 4 * l * this.hang * t * (1 - t)
    if (mitLast && this.x >= x0 && this.x <= x1) { const g = klemme((this.x - x0) / l, .001, .999); y += this.last * 4 * g * (1 - g) * (t < g ? t / g : (1 - t) / (1 - g)) }
    return y
  }
  malen() {
    if (!this.st) return
    const a = this.st[0][0], e = this.st.at(-1)[0], p = []; for (let x = a; x < e; x += 14) p.push(x); p.push(e, this.x); for (const [x] of this.st) p.push(x)
    const linie = l => l.length > 1 ? 'M' + l.sort((q, r) => q - r).map(x => `${x.toFixed(1)} ${this.hoehe(x).toFixed(2)}`).join('L') : '', alle = p.filter(x => x >= a && x <= e)
    if (this.baut) {   // was hinter der Gondel liegt, steht schon, der Rest ist gestrichelt
      this.kabel.setAttribute('d', linie(alle.filter(x => x <= this.x))); this.mast.setAttribute('d', this.masten(x => x <= this.x + 1)); this.offen.setAttribute('d', linie(alle.filter(x => x >= this.x)) + this.masten(x => x > this.x + 1))
    } else this.kabel.setAttribute('d', linie(alle))
    if (this.griff) this.griff.classList.toggle('links', this.x > this.b - this.platz)
    this.kabine.style.transform = `translate(${(this.x - this.gross * 56.6 / 252).toFixed(2)}px,${(this.hoehe(this.x) - this.gross * .055).toFixed(2)}px) rotate(${(this.w * 57.3).toFixed(2)}deg)`; if (this.griff) this.schild()
  }
  /** Das Schild bleibt gerade und am selben Ort, auch wenn die Kabine schaukelt, und es rutscht nie über die Schrift unter dem Seil. */
  schild() {
    const g = this.griff, m = this.griffMass ??= [g.offsetWidth, g.offsetHeight, this.kabine.offsetHeight], [b, h, k] = m; if (!b) { this.griffMass = null; return }
    const x = (this.gross * 56.6 / 252 + 9 + b / 2) * (g.classList.contains('links') ? -1 : 1), y = k * .53 + h / 2, hoch = Math.min(0, this.kasten.clientHeight - 8 - h / 2 - this.hoehe(this.x) + this.gross * .055 - k * .05 - y), c = Math.cos(this.w), s = Math.sin(this.w)
    g.style.rotate = `${(-this.w * 57.3).toFixed(2)}deg`; g.style.translate = `${(c * x + s * (y + hoch) - x).toFixed(1)}px ${(-s * x + c * (y + hoch) - y).toFixed(1)}px`
  }
  /** Das Schild an der Gondel verschwindet, sobald jemand sie benutzt hat. */
  benutzt() { this.griff?.remove(); this.griff = null }
  setzen(x) { this.x = this.ziel = x; this.v = 0; this.malen() }
  fahren(x) { if (ruhe.matches) return this.setzen(x); this.ziel = x; this.los() }
  schubs(w = .12) { if (!ruhe.matches) { this.dw += w * 6; this.los() } }
  los() { if (!this.bild) { this.vorher = performance.now(); this.bild = requestAnimationFrame(t => this.takt(t)) } }
  takt(t) {
    this.bild = 0; let d = Math.min(50, t - this.vorher) / 1000; this.vorher = t; const n = Math.ceil(d / .008); d /= n || 1
    for (let i = 0; i < n; i++) {
      const weg = this.ziel - this.x, brems = 620, soll = Math.sign(weg) * Math.min(this.tempo, Math.sqrt(2 * brems * .66 * Math.abs(weg))), a = klemme((soll - this.v) / .05, -brems, brems)
      this.v += a * d; this.x += this.v * d; if (Math.abs(weg) < .4 && Math.abs(this.v) < 9) { this.x = this.ziel; this.v = 0 }
      this.dw += (-46 * Math.sin(this.w) - 1.9 * this.dw + (this.v ? a * .011 * 6 : 0) * Math.cos(this.w)) * d; this.w = klemme(this.w + this.dw * d, -.62, .62)
    }
    this.malen(); this.beiFahrt?.(this)
    if (this.x !== this.ziel || Math.abs(this.w) > .003 || Math.abs(this.dw) > .01) this.los(); else { this.w = this.dw = 0; this.malen() }
  }
  ende() { cancelAnimationFrame(this.bild); this.waechter.disconnect() }
}
return { Seilbahn }
})()

const $tageszeit = (() => {
// Nacht ist der Normalfall. Wer lieber hell liest, stellt auf Tag um.
const hoerer = new Set(), merken = w => { try { localStorage.setItem('peakside-tag', w ? '1' : '') } catch { /* privates Fenster */ } }
let tag = false
try { tag = localStorage.getItem('peakside-tag') === '1' } catch { /* privates Fenster */ }
const zeigen = () => { document.documentElement.dataset.zeit = tag ? 'tag' : 'nacht'; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tag ? '#ffffff' : '#0e1c38') }
zeigen()
const tageszeit = {
  get nacht() { return !tag },
  wechseln() { tag = !tag; merken(tag); zeigen(); hoerer.forEach(f => f(!tag)) },
  hoeren(f) { hoerer.add(f); return () => hoerer.delete(f) },
}
return { tageszeit }
})()

// Eingang zur Webseite.
//
// Alle Inhalte liegen verschlüsselt im Ordner «d». Aus dem Passwort entsteht hier im Browser ein Schlüssel,
// der den eigentlichen Inhaltsschlüssel aufschliesst. Das Passwort verlässt das Gerät nie, denn es gibt keinen
// Server, der es prüfen könnte. Ein falsches fällt auf, weil AES-GCM die Daten dann ablehnt.
const { Seilbahn } = $seilbahn
const { tageszeit } = $tageszeit

const IV_LAENGE = 12
const ABLAGE = 'peakside-schluessel'
const ART = { avif: 'image/avif', svg: 'image/svg+xml', mp4: 'video/mp4', js: 'text/javascript' }

const tor = document.querySelector('.tor')
const form = tor.querySelector('form'), feld = form.querySelector('input'), knopf = form.querySelector('.tor-los'), meldung = form.querySelector('.tor-meldung')
const anzeige = tor.querySelector('.tor-fahrt')
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches

const ausBase64 = text => Uint8Array.from(atob(text), z => z.charCodeAt(0))
const alsBase64 = bytes => btoa(String.fromCharCode(...bytes))
const alsBytes = text => new TextEncoder().encode(text)
const alsText = bytes => new TextDecoder().decode(bytes)

/* --- Entschlüsseln --- */

/** Jede Datei beginnt mit ihrem Startwert. Der Pfad ist mitversiegelt, Dateien lassen sich also nicht vertauschen. */
async function entschluesseln(schluessel, daten, pfad) {
  return new Uint8Array(await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: daten.subarray(0, IV_LAENGE), additionalData: alsBytes(pfad) }, schluessel, daten.subarray(IV_LAENGE)))
}

/** 600 000 Runden PBKDF2 kosten beim Einsteigen eine halbe Sekunde. Wer Passwörter durchprobiert, zahlt sie jedes Mal. */
async function aufschliessen(passwort, { salz, runden, huelle }) {
  const roh = await crypto.subtle.importKey('raw', alsBytes(passwort.normalize('NFC')), 'PBKDF2', false, ['deriveKey'])
  const tuer = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: ausBase64(salz), iterations: runden }, roh, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  return entschluesseln(tuer, ausBase64(huelle), 'schluessel')
}

async function holen(datei, melden) {
  const antwort = await fetch(datei, datei === 'd/inhalt' ? { cache: 'no-cache' } : undefined)   // das Verzeichnis immer frisch holen, sonst zeigt der Browser nach einem Hochladen noch den alten Stand
  if (!antwort.ok) throw new Error(`${datei}: ${antwort.status}`)
  const teile = []
  let da = 0
  for (const leser = antwort.body.getReader(); ;) {
    const { done, value } = await leser.read()
    if (done) break
    teile.push(value)
    melden?.(da += value.length)
  }
  return new Uint8Array(await new Blob(teile).arrayBuffer())
}

/** Zugriff auf die verschlüsselten Dateien. Die Seite dahinter kennt nur diese drei Funktionen. */
function archiv(schluessel, dateien) {
  const adressen = new Map()
  const lesen = async (pfad, melden) => {
    if (!dateien[pfad]) throw new Error(`${pfad} gibt es nicht`)
    const [name, groesse] = dateien[pfad]
    return entschluesseln(schluessel, await holen(`d/${name}`, da => melden?.(da / groesse, da)), pfad)
  }
  return {
    puffer: async (pfad, melden) => (await lesen(pfad, melden)).buffer,
    daten: async pfad => JSON.parse(alsText(await lesen(pfad))),
    adresse(pfad, melden) {
      if (!adressen.has(pfad)) adressen.set(pfad, lesen(pfad, melden).then(b => URL.createObjectURL(new Blob([b], { type: ART[pfad.split('.').pop()] ?? '' }))))
      return adressen.get(pfad)
    },
  }
}

/* --- Der Hang mit der Gondel --- */

/** Zeichnet Himmel, Horizont und den Hang und stellt die Seilbahn darauf. Der Hang ist der echte unter der Gondelbahn in Splügen. */
const bahn = (() => {
  const kasten = tor.querySelector('.tor-hang'), { punkte, stuetzen } = JSON.parse(tor.dataset.hang), horizont = JSON.parse(tor.dataset.horizont)
  const L = punkte.at(-1)[0], unten = punkte[0][1], oben = Math.max(...punkte.map(p => p[1]))
  kasten.insertAdjacentHTML('beforeend', '<svg class="bild"></svg>')
  const svg = kasten.querySelector('.bild'), boden = s => { const i = Math.max(1, punkte.findIndex(p => p[0] >= s)), [a, b] = [punkte[i - 1], punkte[i]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]) }
  let mass = {}
  const planen = (b, h) => {
    const schmal = b < 700, links = schmal ? 34 : b * .1, rechts = b - (schmal ? 34 : b * .1), tief = h - Math.max(46, h * .09), hoch = h - Math.max(190, h * (schmal ? .34 : .5))
    const x = s => links + (rechts - links) * s / L, y = ho => tief - (tief - hoch) * (ho - unten) / (oben - unten), f = schmal ? .95 : 1.45, seil = schmal ? 42 : 62
    mass = { b, h, x, y, links, rechts, f }
    const schrift = tor.querySelector('h1').getBoundingClientRect(), frei = (cx, cy) => cy < schrift.top - 12 || cy > schrift.top + 330 || cx > schrift.left + 460   // keine Sterne hinter der Schrift
    const sterne = Array.from({ length: 70 }, (_, i) => [(i * 7919 % 1000) / 1000 * b | 0, (i * 104729 % 997) / 997 * h * .56 | 0, .5 + (i * 31 % 7) / 9]).filter(q => frei(q[0], q[1])).map(([cx, cy, r]) => `<circle class="stern" cx="${cx}" cy="${cy}" r="${r.toFixed(2)}"/>`).join('')
    const gipfel = horizont.indexOf(Math.max(...horizont)), k = Math.max(b / 330, 1.7), fern = horizont.map((v, i) => [b * .37 + (i - gipfel) * k, (schmal ? h * .8 : h * .86) - v / 1000 * k * 400]).filter(p => p[0] > -9 - k && p[0] < b + 9)
    const haus = (cx, cy, r) => `<path class="haus" d="M${cx - 25 * f} ${cy + 26 * f}v${-46 * f}l${5 * f} ${-7 * f}h${42 * f}l${5 * f} ${7 * f}v${46 * f}z"/><rect class="fenster" x="${cx + (r ? -17 : -6) * f}" y="${cy - 13 * f}" width="${23 * f}" height="${9 * f}"/>`
    svg.setAttribute('viewBox', `0 0 ${b} ${h}`); svg.style.width = `${b}px`; svg.style.height = `${h}px`
    svg.innerHTML = `${sterne}<path class="fern" d="M-9 ${h}L${fern.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}L${b + 9} ${fern.at(-1)[1]}V${h}Z"/>
      ${haus(links - 14 * f, y(unten) - 25 * f)}${haus(rechts + 14 * f, y(boden(L)) - 25 * f, true)}
      <path class="nah" d="M-9 ${h}V${y(unten) + 3}L${punkte.map(p => `${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('L')}L${b + 9} ${y(boden(L)) - 2}V${h}Z"/>`
    const masten = stuetzen.filter((s, i) => s > L * .03 && s < L * .97 && (!schmal || i % 2)).map(s => [x(s), y(boden(s)) - seil, seil + 3])
    svg.insertAdjacentHTML('beforeend', masten.map(m => `<circle class="lampe" cx="${m[0]}" cy="${m[1] - 5}" r="${3 * f}"/>`).join(''))
    return [[links - 14 * f, y(unten) - seil + 3, 0], ...masten, [rechts + 14 * f, y(boden(L)) - seil + 3, 0]]
  }
  const b = new Seilbahn(kasten, { gross: innerWidth < 700 ? 34 : 50, tempo: 1500, last: 4, stuetzen: planen, beiFahrt: s => svg.querySelectorAll('.lampe').forEach(l => l.classList.toggle('an', s.x >= +l.getAttribute('cx'))) })
  let teil = 0
  const ort = () => mass.links + 4 + (mass.rechts - mass.links - 4) * teil
  b.beiMass = () => { b.x = b.ziel = ort() }; b.setzen(ort())
  return {
    /** Fährt auf den Anteil t der Strecke. Bei 1 ist sie oben. */
    async fahren(t) {
      teil = Math.max(teil, t); b.fahren(ort())
      if (t < 1) return
      for (const ende = performance.now() + (ruhig || document.hidden ? 0 : 2600); performance.now() < ende && Math.abs(b.x - b.ziel) > 30;) await new Promise(f => setTimeout(f, 40))
    },
    ruckeln() { b.schubs(-.16) }, ende: () => b.ende(),
  }
})()

/* --- Ablauf --- */

async function oeffnen(roh) {
  const schluessel = await crypto.subtle.importKey('raw', roh, 'AES-GCM', false, ['decrypt'])
  const { dateien, start } = JSON.parse(alsText(await entschluesseln(schluessel, await holen('d/inhalt'), 'inhalt')))
  sessionStorage.setItem(ABLAGE, alsBase64(roh))
  form.hidden = true; anzeige.hidden = false; anzeige.textContent = 'Türen zu, es geht los.'

  const { puffer, daten, adresse } = globalThis.peakside = archiv(schluessel, dateien)
  const vorn = location.pathname === new URL(document.baseURI).pathname, zuerst = [start.programm, start.gestaltung, ...(vorn ? [start.bilder[tageszeit.nacht ? 0 : 1]] : [])]
  const gesamt = zuerst.reduce((s, p) => s + dateien[p][1], 0), geladen = {}
  const melden = pfad => (_, da) => { geladen[pfad] = da; const t = Object.values(geladen).reduce((a, b) => a + b, 0) / gesamt; bahn.fahren(t * .92) }
  const [programm, gestaltung] = await Promise.all(zuerst.map((p, i) => i === 1 ? puffer(p, melden(p)) : adresse(p, melden(p))))
  const [{ starten }] = await Promise.all([import(programm), bahn.fahren(1)])

  const stil = document.createElement('style')
  stil.textContent = alsText(gestaltung)
  document.head.append(stil)
  await starten()
  tor.classList.add('offen')
  setTimeout(() => { bahn.ende(); tor.remove(); document.querySelector('link[href="tor.css"]').remove() }, 700)
}

form.querySelector('.tor-zeigen').addEventListener('click', e => {
  const offen = feld.type === 'password'
  feld.type = offen ? 'text' : 'password'
  e.target.textContent = offen ? 'Passwort verbergen' : 'Passwort anzeigen'
  e.target.setAttribute('aria-pressed', offen)
  feld.focus()
})

form.addEventListener('submit', async e => {
  e.preventDefault()
  knopf.disabled = true; meldung.textContent = ''
  try {
    const angaben = await (await fetch('schluessel.json', { cache: 'no-cache' })).json()
    const roh = await aufschliessen(feld.value, angaben).catch(() => null)
    if (roh) return await oeffnen(roh)
    meldung.textContent = 'Das Passwort stimmt nicht.'
    bahn.ruckeln(); feld.select()
  } catch (fehler) {
    console.error(fehler)
    form.hidden = false; anzeige.hidden = true
    meldung.textContent = 'Das Laden hat nicht geklappt. Lade die Seite bitte neu.'
  }
  knopf.disabled = false
})

if (!globalThis.crypto?.subtle || !globalThis.DecompressionStream) {
  form.hidden = false; form.innerHTML = '<p>Dein Browser ist für diese Seite zu alt. Mit einer aktuellen Version geht es.</p>'
} else {
  const gemerkt = sessionStorage.getItem(ABLAGE)   // gilt nur für diesen Tab
  try {
    if (!gemerkt) throw 0
    await oeffnen(ausBase64(gemerkt))
  } catch {
    sessionStorage.removeItem(ABLAGE)
    form.hidden = false; anzeige.hidden = true; feld.focus()
  }
}
