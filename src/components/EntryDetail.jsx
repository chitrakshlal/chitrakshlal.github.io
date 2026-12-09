import { Fragment, useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import TitleBlock from './TitleBlock.jsx'
import CaseStudy from './CaseStudy.jsx'

// One detail page layout, reused by Projects, Experience and Outside Academics.
// Order: back link -> title -> organisation -> description -> pictures.
export default function EntryDetail({ items, basePath, backLabel }) {
  const { slug } = useParams()
  const location = useLocation()
  const item = items.find((x) => x.slug === slug)

  // Start each page at the top instead of wherever the list was scrolled.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  // Go back to the list with the same sort order the visitor picked.
  const backTo = location.state?.sort === 'oldest' ? `${basePath}?sort=oldest` : basePath

  if (!item) {
    return (
      <section>
        <h1 className="page-title">Not found</h1>
        <p className="empty-note">This link doesn't match anything on this page.</p>
        <Link className="back-link" to={basePath}>{backLabel}</Link>
      </section>
    )
  }

  return (
    // Project pages centre their text. Experience and certification pages stay left-aligned.
    <article className={'detail' + (basePath === '/projects' ? ' detail--centered' : '')}>
      <Link className="back-link" to={backTo}>
        <svg className="back-link__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="2.25"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {backLabel}
      </Link>

      {/* Projects written in the short case-study format use their own layout */}
      {item.case ? <CaseStudy item={item} /> : (
      <div className="sheet detail__card">
        <header className="detail__head">
          <h1 className="detail__title">{item.title}</h1>
          <TitleBlock item={item} />
        </header>

        <hr className="detail__divider" />

        <section className="detail__section" aria-labelledby="desc-heading">
          <h2 id="desc-heading" className="section-title">Description</h2>
          <div className="prose">
            {/* Up to 3 paragraphs (about, what I did, takeaway).
                Entries without about use free-form description blocks, which can
                place pictures between the paragraphs. */}
            {item.about !== undefined
              ? [item.about, item.did, item.takeaway]
                  .filter(Boolean)
                  .map((text, i) => <p key={i}>{text}</p>)
              : item.description.map((block, i) =>
              block.type === 'figures' ? (
                <div key={i} className={'figures' + (block.sequence ? ' figures--sequence' : '')}>
                  {block.items.map((fig, j) => (
                    <Fragment key={fig.src}>
                      {block.sequence && j > 0 && (
                        <svg className="figures__arrow" viewBox="0 0 40 24" width="40" height="24" aria-hidden="true">
                          <path d="M2 12H36M26 3l10 9-10 9" fill="none" stroke="currentColor" strokeWidth="2.5"
                            strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      <figure className="figures__item">
                        <a href={fig.src} target="_blank" rel="noreferrer" className="image-grid__link">
                          <img src={fig.src} alt={fig.caption} loading="lazy" />
                        </a>
                        <figcaption>{fig.caption}</figcaption>
                      </figure>
                    </Fragment>
                  ))}
                </div>
              ) : block.type === 'list' ? (
                <ul key={i}>
                  {block.items.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{block.text}</p>
              ),
            )}
          </div>

          {item.tags.length > 0 && (
            <>
              <h3 className="subsection-title">Tools and skills</h3>
              <ul className="tag-list">
                {item.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </>
          )}

          {item.links.length > 0 && (
            <div className="detail__links">
              {item.links.map((l) => (
                <a key={l.url} className="button" href={l.url} target="_blank" rel="noreferrer">
                  {l.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
        </section>
      </div>
      )}

      {!item.case && item.images.length > 0 && (
        <section aria-label="Images">
          <ul className="image-grid">
            {item.images.map((src, i) => (
              <li key={src}>
                <a href={src} target="_blank" rel="noreferrer" className="image-grid__link">
                  <img src={src} alt={`${item.title}, image ${i + 1}`} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
