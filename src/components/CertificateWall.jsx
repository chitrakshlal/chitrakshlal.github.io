import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Scribble from './Scribble.jsx'
import useReveal from '../lib/useReveal.js'
import { sortByDate, formatDate } from '../lib/entries.js'

// Small tiles that wrap onto new rows as certifications are added.
// A tile shows item.certificate, or the logo until that picture exists.
function CertificateTiles({ items, basePath }) {
  const listRef = useRef(null)
  useReveal(listRef, [items.length])

  return (
    <ul className="cert-wall" ref={listRef}>
      {items.map((item) => (
        <li key={item.slug}>
          <Link data-reveal to={`${basePath}/${item.slug}`} className="cert-card">
            {item.certificate ? (
              <img className="cert-card__certificate" src={item.certificate} alt={`${item.title} certificate`} />
            ) : (
              <img className="cert-card__logo" src={item.logo} alt={item.logoAlt || ''} />
            )}
            <h2 className="cert-card__title">{item.title}</h2>
            {item.date && <p className="cert-card__date">{formatDate(item.date)}</p>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

// The full Certifications page, newest first.
export default function CertificateWall({ title, items, basePath }) {
  return (
    <section>
      <div className="list-header">
        <h1 className="page-title"><Scribble>{title}</Scribble></h1>
      </div>
      <CertificateTiles items={sortByDate(items, 'newest')} basePath={basePath} />
    </section>
  )
}
