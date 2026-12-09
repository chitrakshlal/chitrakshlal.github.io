import { useEffect } from 'react'

// Scroll-linked edge fade, matching the reference videos (JavaScript fallback):
// - an item entering at the BOTTOM of the screen starts invisible (its dot tiny)
//   and becomes fully visible as it moves a short way up into the screen;
// - items in the middle of the screen are always fully visible;
// - an item leaving at the TOP fades out as it reaches the top edge.
// It's tied directly to scroll position (no timers): stop half-way and the item
// stays half-faded, exactly like the CodePen.
//
// How it works:
// - On every scroll (at most once per screen refresh, via requestAnimationFrame)
//   we measure each marked item and work out a value from 0 (hidden) to 1 (shown).
// - That value is written to a CSS variable --reveal on the item. The CSS uses it
//   for opacity, and for the size of the timeline dot.

const tracked = new Set()
let frame = 0

function fadeZone() {
  // How far into the screen an item travels while fading: 15% of the window
  // height, capped so it never feels sluggish on tall screens.
  return Math.min(140, window.innerHeight * 0.15)
}

function update() {
  frame = 0
  const vh = window.innerHeight
  const zone = fadeZone()
  tracked.forEach((el) => {
    const r = el.getBoundingClientRect()
    const fromBottom = (vh - r.top) / zone   // entering at the bottom edge
    const fromTop = r.bottom / zone          // leaving at the top edge
    const v = Math.max(0, Math.min(1, fromBottom, fromTop))
    el.style.setProperty('--reveal', v.toFixed(3))
  })
}

function requestUpdate() {
  if (!frame) frame = requestAnimationFrame(update)
}

// Browsers with CSS scroll-driven animations (Chrome, Edge, Safari) do the whole
// effect in CSS (see styles.css), so this script only runs as a fallback (Firefox).
const cssDoesIt =
  typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: view()')

export default function useReveal(containerRef, deps = []) {
  useEffect(() => {
    if (cssDoesIt) return
    const root = containerRef.current
    if (!root) return
    const els = [...root.querySelectorAll('[data-reveal]')]
    els.forEach((el) => tracked.add(el))

    if (tracked.size === els.length) {
      // first user: start listening
      window.addEventListener('scroll', requestUpdate, { passive: true })
      window.addEventListener('resize', requestUpdate)
    }
    update()

    return () => {
      els.forEach((el) => tracked.delete(el))
      if (tracked.size === 0) {
        window.removeEventListener('scroll', requestUpdate)
        window.removeEventListener('resize', requestUpdate)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
