// The short "case study" layout for a project detail page.
// Built to be read in about 30 seconds, outcome first:
//   title → outcome (one line, with a number) → key numbers
//   → hero picture → my role → how I did it (steps with pictures)
//   → what I learned → tools and links.
// A project uses this layout when its entry in projects.js has a `case` field.
export default function CaseStudy({ item }) {
  const c = item.case

  return (
    <div className="sheet detail__card case">
      <header className="detail__head">
        <h1 className="detail__title">{item.title}</h1>
        <p className="case__outcome">{c.outcome}</p>

        {/* Key numbers as a plain spec row (no tinted cards): the first one is the headline figure */}
        <dl className="case__stats">
          {c.keyNumbers.map((k) => (
            <div key={k.label} className="case__stat">
              <dt>{k.label}</dt>
              <dd>{k.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {c.hero && (
        <figure className="case__hero">
          <a href={c.hero.src} target="_blank" rel="noreferrer" className="image-grid__link">
            <img src={c.hero.src} alt={c.hero.caption} />
          </a>
          <figcaption>{c.hero.caption}</figcaption>
        </figure>
      )}

      <hr className="detail__divider" />

      <section className="detail__section">
        {/* Two columns: my role on the left, materials (or project facts) on the right */}
        <div className="case__pair">
          <div>
            <h2 className="section-title">My role</h2>
            <ul className="case__role">
              {c.role.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {c.materials ? (
            <div>
              <h2 className="section-title">What it's made of</h2>
              <dl className="case__materials">
                {c.materials.map((m) => (
                  <div key={m.part} className="case__material">
                    <dt>{m.part}</dt>
                    <dd>{m.material}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : c.facts ? (
            <div>
              <h2 className="section-title">Project facts</h2>
              <dl className="case__materials">
                {c.facts.map((f) => (
                  <div key={f.label} className="case__material">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        <h2 className="section-title case__gap">How I did it</h2>
        <ol className="case__steps">
          {c.steps.map((step, i) => (
            <li key={i} className={'case__step' + (step.image ? ' case__step--split' : '')}>
              <div className="case__step-text">
                <p className="case__step-label">
                  Step {i + 1}{step.tool ? ` · ${step.tool}` : ''}
                </p>
                <p>{step.text}</p>
              </div>
              {step.image && (
                <figure className="figures__item case__step-figure">
                  <a href={step.image} target="_blank" rel="noreferrer" className="image-grid__link">
                    <img src={step.image} alt={step.caption} loading="lazy" />
                  </a>
                  <figcaption>{step.caption}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ol>

        <h2 className="section-title case__gap case__learned-title">What I learned</h2>
        <p className="case__learned">{c.learned}</p>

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
  )
}
