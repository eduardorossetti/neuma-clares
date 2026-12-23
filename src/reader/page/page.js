const LYRIC_FONT = "'EB Garamond', 'EB Garamond Extended', serif"
const CHORD_FONT = "'Work Sans', sans-serif"
const FONTS_TO_LOAD = [
  "400 20px 'EB Garamond'",
  "italic 400 20px 'EB Garamond'",
  "400 20px 'EB Garamond Extended'",
  "600 20px 'Work Sans'",
]

const BASE_LYRIC_SIZE = 16
const BASE_GLYPH_SCALING = 1 / 16
const TABLET_ZOOM = 1.75
const PHONE_ZOOM = 1.25
const PHONE_WIDTH = 600

const SCROLL_MARGIN = 16

const chantElement = document.getElementById('chant')
const creditElement = document.getElementById('credit')

let currentPayload = null
let drawnWidth = 0
let drawnLanguages = ''

function post(type, message) {
  window.ReactNativeWebView?.postMessage(JSON.stringify({ type, message }))
}

function createContext({ colors, textScale }) {
  const zoom = (window.innerWidth < PHONE_WIDTH ? PHONE_ZOOM : TABLET_ZOOM) * textScale
  const context = new window.exsurge.ChantContext()

  context.textColor = colors.text
  context.neumeLineColor = colors.text
  context.staffLineColor = colors.text
  context.dividerLineColor = colors.text
  context.negativeFillColor = colors.background
  context.setRubricColor(colors.rubric)
  context.setFont(LYRIC_FONT, BASE_LYRIC_SIZE * zoom)
  context.setGlyphScaling(BASE_GLYPH_SCALING * zoom)

  Object.assign(context.textStyles.al, {
    font: CHORD_FONT,
    size: BASE_LYRIC_SIZE * zoom * 0.82,
    color: colors.primary,
    prefix: '<b>',
  })

  return context
}

function drawColumn({ heading, gabc }, payload) {
  const column = document.createElement('section')

  // ! No lang="la" here: EB Garamond then draws every "u" as "v" (Advenervnt).
  column.className = 'column'
  chantElement.append(column)

  if (heading) {
    const title = document.createElement('h2')

    title.textContent = heading
    column.append(title)
  }

  const context = createContext(payload)
  const mappings = window.exsurge.Gabc.createMappingsFromSource(context, gabc)
  const score = new window.exsurge.ChantScore(context, mappings, true)

  if (payload.mode) {
    score.annotation = new window.exsurge.Annotation(context, payload.mode)
  }

  score.performLayout(context)
  score.layoutChantLines(context, column.clientWidth)
  column.append(score.createSvgNode(context))

  if (column.querySelectorAll('.note').length === 0) {
    throw new Error('The chant was drawn with no notes')
  }
}

function draw() {
  const { colors, columns, credit } = currentPayload
  const languages = columns.map(({ language }) => language).join()

  // * A new size, theme or width keeps the reader's place. Another language starts from the top.
  const hasSameText = languages === drawnLanguages
  const scrollRatio = hasSameText ? window.scrollY / document.documentElement.scrollHeight : 0

  for (const [name, color] of Object.entries(colors)) {
    document.documentElement.style.setProperty(`--${name}`, color)
  }

  drawnWidth = document.documentElement.clientWidth
  drawnLanguages = languages
  chantElement.replaceChildren()
  chantElement.classList.toggle('two-languages', columns.length > 1)

  for (const column of columns) {
    drawColumn(column, currentPayload)
  }

  creditElement.textContent = credit
  window.scrollTo(0, scrollRatio * document.documentElement.scrollHeight)
}

function tryToDraw() {
  try {
    draw()
    post('rendered')
  } catch (error) {
    post('error', String(error))
  }
}

// * Moves to the next staff that is not fully on screen, so a tap never cuts a staff in half.
function moveOneScreen(isForward) {
  const height = window.innerHeight
  const tops = []

  for (const line of document.querySelectorAll('.chantLine')) {
    const { top, bottom } = line.getBoundingClientRect()
    const isTarget = isForward ? bottom > height && top > SCROLL_MARGIN : top >= SCROLL_MARGIN - height && top < 0

    if (isTarget) {
      tops.push(top - SCROLL_MARGIN)
    }
  }

  const fallback = isForward ? height * 0.8 : -height
  const distance = tops.length > 0 ? Math.min(...tops) : fallback
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollBy({ top: distance, behavior: prefersReducedMotion ? 'instant' : 'smooth' })
}

window.renderChant = async (payload) => {
  currentPayload = payload

  // * The text is measured to place the notes, so the fonts have to be there first.
  await Promise.all(FONTS_TO_LOAD.map((font) => document.fonts.load(font)))

  if (payload === currentPayload) {
    tryToDraw()
  }
}

window.addEventListener('error', ({ message }) => post('error', message))
window.addEventListener('unhandledrejection', ({ reason }) => post('error', String(reason)))

window.addEventListener('resize', () => {
  const hasNewWidth = document.documentElement.clientWidth !== drawnWidth

  if (drawnWidth > 0 && hasNewWidth) {
    tryToDraw()
  }
})

document.addEventListener('click', ({ clientY }) => {
  moveOneScreen(clientY > window.innerHeight * 0.4)
})

post('ready')
