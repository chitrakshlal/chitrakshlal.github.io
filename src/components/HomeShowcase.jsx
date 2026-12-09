import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Scribble from './Scribble.jsx'
import CertificateGallery from './CertificateGallery.jsx'
import PaintedPhoto from './PaintedPhoto.jsx'
import useReveal from '../lib/useReveal.js'
import { sortByDate, formatDateRange } from '../lib/entries.js'

// One homepage section (Projects / Experience / Certifications / Awards).
// Shows the newest `count` entries, alternating left and right of the centre
// line that continues down from the runway, then a button to the full page.
// featured: slugs to show, in that order, instead of the newest `count`.
// withImage: show a hero picture on the outer side of each card
// (uses the entry's `hero` image if set, otherwise its first image).
// gallery: show every entry as a moving gallery instead of the timeline.
// startRight: the first card sits on the right instead of the left.
// photo: painted picture in the empty space beside the first card. photoAlt describes it;
// photoSize, photoFocus and photoSlant are PaintedPhoto's size, focus and slant.
export default function HomeShowcase({ id, title, items, basePath, count = 3, featured, allLabel, withImage = false, gallery = false, startRight = false, photo, photoAlt, photoSize, photoFocus, photoSlant }) {
  const shown = featured
    ? featured.map((slug) => items.find((item) => item.slug === slug)).filter(Boolean)
    : sortByDate(items, 'newest').slice(0, count)
  const listRef = useRef(null)
  useReveal(listRef, [shown.length])

  return (
    <section className={'showcase' + (withImage ? ' showcase--wide' : '')} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="showcase__heading">
        <Scribble>{title}</Scribble>
      </h2>

      {gallery ? (
        <CertificateGallery items={sortByDate(items, 'newest')} basePath={basePath} />
      ) : (
      <ol className="showcase__list" ref={listRef}>
        {shown.map((item, i) => (
          <li
            key={item.slug}
            data-reveal
            className={'showcase__item ' + (i % 2 === (startRight ? 1 : 0) ? 'showcase__item--left' : 'showcase__item--right')}
          >
            {photo && i === 0 && <PaintedPhoto src={photo} alt={photoAlt} size={photoSize} focus={photoFocus} slant={photoSlant} />}
            <span className="showcase__node" aria-hidden="true" />
            <Link
              to={`${basePath}/${item.slug}`}
              className={
                'entry-box showcase__card' +
                (item.logo ? ' entry-box--with-logo' : '') +
                (withImage ? ' showcase__card--image' : '')
              }
            >
              {withImage && (item.hero || item.images?.[0]) && (
                <div className="showcase__media">
                  <img src={item.hero || item.images[0]} alt="" loading="lazy" />
                </div>
              )}
              {item.logo && (
                <div className="entry-box__logo">
                  <img src={item.logo} alt={item.logoAlt || ''} />
                </div>
              )}
              <div className="entry-box__main">
                <div className="entry-box__text">
                  <p className={'showcase__date' + (item.date ? '' : ' entry-box__date--empty')}>
                    {formatDateRange(item)}
                  </p>
                  <h3 className="entry-box__title">{item.title}</h3>
                  <p className="entry-box__overview">{item.overview}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      )}

      <div className="showcase__end">
        <Link to={basePath} className="button">{allLabel}</Link>
      </div>
    </section>
  )
}
