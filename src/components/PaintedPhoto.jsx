import { useEffect, useRef } from 'react'
import { seededRandom, zigzag } from './Scribble.jsx'

const WIDTH = 400
const HEIGHT = 300
const PEN = 13       // half the width of a brush stroke
const STEP = 16      // sideways distance between one brush stroke and the next
const HIDDEN = 1.01  // dash offset that hides a stroke completely, including its round start

// A photo that looks painted on: the same slanted pen strokes as the section
// titles, drawn much thicker and used as a mask, so the photo only shows
// through the strokes. Seeded from the file name, so the shape never changes.
//
// The strokes paint themselves in as the photo scrolls up the screen and rub
// back out if the visitor scrolls back, so the motion follows the scrollbar.
//
// size:  the file's real [width, height] in pixels (optional: without it the photo is cropped from its centre)
// focus: [x, y] from 0 to 1, the part of the photo to keep in view
// slant: how far the brush leans; a negative number leans the other way
// className: extra class, so the photo can sit in layouts other than the showcase
// height:    frame height (width is always 400). 300 is landscape 4:3, 533 is portrait 3:4.
export default function PaintedPhoto({ src, alt, size, focus = [0.5, 0.5], slant = 70, className = '', height = HEIGHT }) {
  const svgRef = useRef(null)
  const rand = seededRandom(src)
  const maskId = `paint-${src.replace(/\W/g, '')}`

  // Strokes stop short of the edges so their round, uneven ends aren't cut off.
  const paintHeight = height - PEN * 2
  const passes = [50, 58].map((start) => zigzag(rand, start, 350, paintHeight, STEP, slant))

  // Same as object-fit: cover, with focus choosing which part gets cropped.
  // Without a size, the browser crops the photo to fill the frame from its centre.
  const scale = size ? Math.max(WIDTH / size[0], height / size[1]) : 1
  const imageWidth = size ? size[0] * scale : WIDTH
  const imageHeight = size ? size[1] * scale : height

  useEffect(() => {
    const svg = svgRef.current
    const strokes = svg.querySelectorAll('path')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      strokes.forEach((stroke) => { stroke.style.strokeDashoffset = 0 })
      return
    }

    let frame = 0
    function paint() {
      frame = 0
      // Starts as the photo's top edge enters the screen, done when it's 40% of the way down.
      const start = window.innerHeight * 0.95
      const end = window.innerHeight * 0.4
      const progress = (start - svg.getBoundingClientRect().top) / (start - end)
      const left = 1 - Math.max(0, Math.min(1, progress))
      strokes.forEach((stroke) => { stroke.style.strokeDashoffset = left * HIDDEN })
    }
    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    paint()
    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('resize', requestPaint)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestPaint)
      window.removeEventListener('resize', requestPaint)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      className={className || 'showcase__photo'}
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={alt}
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={height}>
        {passes.map((d, i) => (
          <path
            key={i}
            d={d}
            transform={`translate(0 ${PEN})`}
            pathLength="1"
            fill="none"
            stroke="#fff"
            strokeWidth={PEN * 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 2"
            strokeDashoffset={HIDDEN}
          />
        ))}
      </mask>
      <image
        href={src}
        x={(WIDTH - imageWidth) * focus[0]}
        y={(height - imageHeight) * focus[1]}
        width={imageWidth}
        height={imageHeight}
        preserveAspectRatio={size ? undefined : 'xMidYMid slice'}
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
