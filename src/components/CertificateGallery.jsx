import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '../lib/entries.js'

const CARD_WIDTH = 264 // card plus the gap after it, from .gallery__card in styles.css
const WIDEST_SCREEN = 2560
const SPEED = 30       // pixels per second while drifting
const DRAG_START = 5   // pixels the pointer must move before a press counts as a drag

// Homepage Certifications and Awards: cards drifting right to left in an endless loop.
// Hovering or tabbing into it stops the drift, and it can be dragged either way.
// offset is how far the track has moved left; it wraps after one copy of the
// cards, which looks identical, so the loop never shows a jump.
// A card shows item.certificate, or the logo until that picture exists.
export default function CertificateGallery({ items, basePath }) {
  // Enough copies of the cards to fill a wide screen with one spare, however few cards there are.
  const copies = Math.ceil(WIDEST_SCREEN / (items.length * CARD_WIDTH)) + 1
  const trackRef = useRef(null)
  const offset = useRef(0)
  const held = useRef({ hover: false, focus: false })
  const drag = useRef(null)   // while pressed: { id, x, moved }
  const justDragged = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = performance.now()

    function tick(now) {
      const seconds = Math.min((now - last) / 1000, 0.1)
      last = now
      const still = held.current.hover || held.current.focus || drag.current || reduceMotion.matches
      if (!still) offset.current += SPEED * seconds
      const copyWidth = track.firstChild.offsetWidth
      offset.current = ((offset.current % copyWidth) + copyWidth) % copyWidth
      track.style.transform = `translateX(${-offset.current}px)`
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  function handlePointerDown(e) {
    if (e.button === 0) drag.current = { id: e.pointerId, x: e.clientX, moved: false }
  }

  function handlePointerMove(e) {
    const press = drag.current
    if (!press || press.id !== e.pointerId) return
    const distance = e.clientX - press.x
    if (!press.moved && Math.abs(distance) < DRAG_START) return
    if (!press.moved) {
      press.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('is-dragging')
    }
    offset.current -= distance
    press.x = e.clientX
  }

  function handlePointerEnd(e) {
    if (!drag.current) return
    justDragged.current = drag.current.moved
    drag.current = null
    e.currentTarget.classList.remove('is-dragging')
  }

  // A drag shouldn't also open the card it started on.
  function handleClickCapture(e) {
    if (justDragged.current) e.preventDefault()
    justDragged.current = false
  }

  return (
    <div
      className="gallery"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') held.current.hover = true }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') held.current.hover = false }}
      onFocus={() => { held.current.focus = true }}
      onBlur={() => { held.current.focus = false }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={handleClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="gallery__track" ref={trackRef}>
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} className="gallery__group" aria-hidden={copy > 0 || undefined}>
            {items.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`${basePath}/${item.slug}`}
                  className="gallery__card"
                  tabIndex={copy > 0 ? -1 : undefined}
                >
                  {item.certificate ? (
                    <img className="cert-card__certificate" src={item.certificate} alt="" />
                  ) : (
                    <img className="cert-card__logo" src={item.logo} alt="" />
                  )}
                  <span className="gallery__title">{item.title}</span>
                  {item.date && <span className="gallery__date">{formatDate(item.date)}</span>}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
