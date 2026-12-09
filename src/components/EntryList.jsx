import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Scribble from './Scribble.jsx'
import useReveal from '../lib/useReveal.js'
import { sortByDate, formatDateRange } from '../lib/entries.js'

// One list page layout, reused by Projects, Experience and Outside Academics.
// items:    the array from a data file
// basePath: '/projects', '/experience', ...
// sortable: false keeps the order of the data file (hand-picked) and hides the sort control.
// withPhotos: a small round photo from each entry sits over the top corner of its card,
//             alternating right then left, and the tree arrows on the left are hidden.
//             Its crop comes from the entry's thumb field (see projects.js).
export default function EntryList({ title, items, basePath, sortable = true, withPhotos = false }) {
  // Sort choice lives in the URL (?sort=oldest) so it survives
  // opening an entry and pressing "Back".
  const [params, setParams] = useSearchParams()
  const order = params.get('sort') === 'oldest' ? 'oldest' : 'newest'
  const sorted = sortable ? sortByDate(items, order) : items
  const listRef = useRef(null)
  useReveal(listRef, [order, items.length])

  function handleSortChange(e) {
    setParams(e.target.value === 'oldest' ? { sort: 'oldest' } : {}, { replace: true })
  }

  return (
    <section className={'entry-page' + (withPhotos ? ' entry-page--photos' : '')}>
      <div className="list-header">
        <h1 className="page-title"><Scribble>{title}</Scribble></h1>
        {sortable && (
          <div className="sort-control">
            <label htmlFor="sort">Sort from:</label>
            <select id="sort" value={order} onChange={handleSortChange}>
              <option value="newest">Newest to Oldest</option>
              <option value="oldest">Oldest to Newest</option>
            </select>
          </div>
        )}
      </div>

      <ul className="entry-list" ref={listRef}>
        {sorted.map((item, i) => {
          // Picture for the painted photo: the project page's main picture
          const thumb = item.thumb || {}
          const photo = withPhotos ? thumb.src || item.case?.hero?.src || item.images?.[0] : null
          const [fx, fy] = thumb.focus || [0.5, 0.5]
          return (
          <li
            key={item.slug}
            className={photo ? 'entry-row ' + (i % 2 === 0 ? 'entry-row--photo-right' : 'entry-row--photo-left') : undefined}
          >
            <Link
              data-reveal
              to={`${basePath}/${item.slug}`}
              state={{ sort: order }}
              className={'entry-box' + (item.logo ? ' entry-box--with-logo' : '')}
            >
              {item.logo && (
                <div className="entry-box__logo">
                  <img src={item.logo} alt={item.logoAlt || ''} />
                </div>
              )}
              {/* Title + overview on the left, date on the right.
                  With a logo, this whole block is centred against the logo panel. */}
              <div className="entry-box__main">
                <div className="entry-box__text">
                  <h2 className="entry-box__title">{item.title}</h2>
                  <p className="entry-box__overview">{item.overview}</p>
                </div>
                <p className={'entry-box__date' + (item.date ? '' : ' entry-box__date--empty')}>
                  {formatDateRange(item)}
                </p>
              </div>
            </Link>
            {photo && (
              <div className="entry-photo" data-reveal>
                {/* The focus point of the picture is moved to the centre of the circle */}
                <img
                  src={photo}
                  alt=""
                  loading="lazy"
                  style={{
                    height: `${(thumb.zoom || 1) * 100}%`,
                    transform: `translate(${-fx * 100}%, ${-fy * 100}%)`,
                  }}
                />
              </div>
            )}
          </li>
          )
        })}
      </ul>
    </section>
  )
}
