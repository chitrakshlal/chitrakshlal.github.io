// Puts a rough, slanted marker-pen scribble BEHIND a word (used on the section titles).
//
// How the drawing is made:
// - Each colour is one long zigzag: the pen runs up and down across the title on
//   a slant, stopping at a slightly different height each time. That gives the
//   ragged top and bottom edges, like colouring in by hand.
// - Two passes per colour fill most of the gaps but leave a few streaks showing.
// - Each title gets one colour or two from TITLE_COLORS. With two, the first starts
//   on the left, the second ends on the right, and they overlap in the middle.
// - The randomness is seeded from the title text, so the same title always
//   gets the same scribble (it doesn't change on every reload).
// - No animation. It's decoration only, so screen readers skip it (aria-hidden).

const HEIGHT = 60
const PEN_STEP = 5   // sideways distance between one pen stroke and the next
const SLANT = 14     // how far the top of a stroke leans right of its bottom

const TITLE_COLORS = {
  'Projects I Have Taken On': ['yellow', 'blue'],
  Projects: ['blue'],
  Experience: ['ink'],
  Certifications: ['blue', 'yellow'],
  'Outside Academics': ['yellow'],
}

// Tiny repeatable random-number generator (same seed = same numbers).
export function seededRandom(text) {
  let seed = 0
  for (const ch of text) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// One zigzag pass of the pen from x = start to x = end.
// Also paints the photos in PaintedPhoto.jsx, which use a bigger height, step and slant.
export function zigzag(rand, start, end, height = HEIGHT, step = PEN_STEP, slant = SLANT) {
  const r = (n) => Math.round(n * 10) / 10
  const rag = height * 0.2   // how unevenly the strokes stop at the top and bottom
  let d = ''
  let down = false
  for (let x = start; x <= end; x += step / 2) {
    const y = down ? height - 2 - rand() * rag : 2 + rand() * rag
    const lean = down ? -slant / 2 : slant / 2
    const wobble = (rand() - 0.5) * 2
    d += `${d ? 'L' : 'M'}${r(x + lean + wobble)} ${r(y)}`
    down = !down
  }
  return d
}

export default function Scribble({ children }) {
  const text = typeof children === 'string' ? children : 'Title'
  const rand = seededRandom(text)
  const colors = TITLE_COLORS[text] ?? ['yellow']
  // Width follows the length of the text so long titles get a long scribble.
  const width = Math.max(140, text.length * 17)
  const spans = colors.length === 2
    ? [[0, width * 0.62], [width * 0.42, width]]
    : [[0, width]]

  return (
    <span className={`scribble scribble--${colors.join('-')}`}>
      <svg
        className="scribble__mark"
        viewBox={`0 0 ${width} ${HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {colors.map((color, i) => (
          <path
            key={color}
            className={`scribble__pen scribble__pen--${color}`}
            d={zigzag(rand, spans[i][0], spans[i][1]) + zigzag(rand, spans[i][0] + 2, spans[i][1])}
          />
        ))}
      </svg>
      <span className="scribble__text">{children}</span>
    </span>
  )
}
