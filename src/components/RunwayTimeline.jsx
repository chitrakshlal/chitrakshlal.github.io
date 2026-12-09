import { useEffect, useRef, useState } from 'react'
import { formatDate, formatDuration } from '../lib/entries.js'
import useReveal from '../lib/useReveal.js'
import PaintedPhoto from './PaintedPhoto.jsx'

// A vertical runway down the middle of the page with a plane on it.
//
// How it works (no library, no backend):
// 1. The page scrolls normally. Nothing is "hijacked".
// 2. The journey starts at the BOTTOM of the runway. The plane climbs the
//    runway as you scroll UP the page. Items are drawn top to bottom in the
//    same order as journey.js.
// 3. On every scroll, we measure where the runway is on screen and put the
//    plane at the point of the runway that lines up with the middle of the
//    screen. So the plane stays roughly mid-screen while the runway (and the
//    whole page) slides past underneath it.
// 4. Every milestone the plane has climbed past (below the plane) is "reached",
//    and the runway below the plane is lit.
// 5. The plane points the way it's moving: scrolling up = nose up (climbing),
//    scrolling down = nose down (rolling back to the start).
// The plane's position is set directly from the scroll position, so there are
// no timed animations or transitions anywhere.

// Gap (px) between the runway ends and the furthest the plane's centre can go.
const END_GAP = 104

export default function RunwayTimeline({ items }) {
  const trackRef = useRef(null)
  const planeRef = useRef(null)
  const travelledRef = useRef(null)
  const markerRefs = useRef([])
  const [reached, setReached] = useState('')
  const [missingLogos, setMissingLogos] = useState({})
  const listRef = useRef(null)
  useReveal(listRef, [items.length])

  useEffect(() => {
    let lastScrollY = window.scrollY
    let headingDown = true
    let frame = 0

    function update() {
      frame = 0
      const track = trackRef.current
      if (!track) return

      const rect = track.getBoundingClientRect()
      const runwayLength = rect.height
      const scrollY = window.scrollY
      const half = window.innerHeight / 2

      // Scroll position where the plane is at the TOP of the runway
      // (runway top at the middle of the screen)...
      const runwayTop = rect.top + scrollY
      const top = runwayTop - half
      // ...and where it is at the BOTTOM, i.e. the start of the journey
      // (runway bottom at mid-screen, or the bottom of the page if we can't
      // scroll that far).
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const bottom = Math.min(runwayTop + runwayLength - half, maxScroll)

      // fraction: 0 = plane at the top end, 1 = plane at the bottom (start)
      const fraction = bottom > top ? Math.min(Math.max((scrollY - top) / (bottom - top), 0), 1) : 1
      // Keep the plane inside the runway, clear of the striped ends.
      const y = END_GAP + fraction * (runwayLength - 2 * END_GAP)

      if (scrollY !== lastScrollY) headingDown = scrollY > lastScrollY
      lastScrollY = scrollY

      // Plane SVG points up by default, so rotate 180° when scrolling down.
      planeRef.current.style.transform =
        `translate(-50%, -50%) translateY(${y}px) rotate(${headingDown ? 180 : 0}deg)`
      // Light the runway from the plane down to the start (bottom).
      travelledRef.current.style.top = `${y}px`

      // Mark which milestones are at or below the plane.
      const reachedNow = markerRefs.current.map((marker) => {
        if (!marker) return false
        const m = marker.getBoundingClientRect()
        return m.top + m.height / 2 - rect.top >= y
      })
      const key = reachedNow.map(Number).join('')
      setReached((prev) => (prev === key ? prev : key))
    }

    // requestAnimationFrame = do the maths at most once per screen refresh,
    // so fast scrolling doesn't make the browser do extra work.
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items.length])

  return (
    <div className="journey__track" ref={trackRef}>
      <div className="runway" aria-hidden="true">
        <div className="runway__threshold runway__threshold--top" />
        <div className="runway__centreline" />
        <div className="runway__travelled" ref={travelledRef} />
        <div className="runway__threshold runway__threshold--bottom" />
        <svg className="runway__plane" ref={planeRef} viewBox="0 0 64 64" width="68" height="68">
          {/* top-down airliner, nose pointing up */}
          <g fill="#ffffff" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <rect x="13" y="29" width="5" height="9" rx="2" />
            <rect x="46" y="29" width="5" height="9" rx="2" />
            <path d="M32 2C34.5 2 35.5 5 35.5 9V22L62 36V41L35.5 34V50L46 57V60.5L34 58L32 62L30 58L18 60.5V57L28.5 50V34L2 41V36L28.5 22V9C28.5 5 29.5 2 32 2Z" />
          </g>
        </svg>
      </div>

      <ol className="journey__list" ref={listRef}>
        {items.map((item, i) => (
          <li
            key={i}
            data-reveal
            className={
              'journey__item' +
              (i % 2 === 0 ? ' journey__item--left' : ' journey__item--right') +
              (reached[i] === '1' ? ' is-reached' : '')
            }
          >
            {/* Painted photo in the empty space on the other side of the runway */}
            {item.photo && (
              <PaintedPhoto
                className={'journey__photo' + (item.photoPortrait ? ' journey__photo--portrait' : '')}
                height={item.photoPortrait ? 533 : 300}
                src={item.photo}
                alt={item.photoAlt}
                size={item.photoSize}
                focus={item.photoFocus}
                slant={i % 2 === 0 ? -70 : 70}
              />
            )}
            <span
              className="journey__marker"
              ref={(el) => (markerRefs.current[i] = el)}
              aria-hidden="true"
            />
            <div className="journey__card">
              {item.logo && !missingLogos[i] && (
                <div className="journey__logo">
                  <img
                    src={item.logo}
                    alt={item.alt || ''}
                    onError={() => setMissingLogos((m) => ({ ...m, [i]: true }))}
                  />
                </div>
              )}
              <div className="journey__body">
                <p className="journey__date">
                  {formatDate(item.start)} – {formatDate(item.end)}{' '}
                  <span className="journey__length">({formatDuration(item.start, item.end)})</span>
                </p>
                <h3 className="journey__title">{item.title}</h3>
                {item.text && <p className="journey__text">{item.text}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
