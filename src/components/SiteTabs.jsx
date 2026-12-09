import { Fragment } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

// Folder-style tabs across the top of every page.
// NavLink adds the "active" class to the tab for the page you're on
// (including detail pages, e.g. /projects/glider... keeps "Projects" active).
const TABS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/awards', label: 'Awards' },
]

export default function SiteTabs() {
  const { pathname, hash } = useLocation()
  const onAbout = pathname === '/' && hash === '#about'
  return (
    <nav className="tabs" aria-label="Site">
      <ul className="tabs__list">
        {/* "CL" monogram in the 3D lettering (public/home/logo.png) */}
        <li className="tabs__logo">
          <Link to="/" aria-label="Chitraksh Lal, home">
            <img src="/home/logo.png" alt="" width="255" height="93" />
          </Link>
        </li>
        {TABS.map((t) => (
          <Fragment key={t.to}>
            <li>
              <NavLink
                to={t.to}
                end={t.end}
                className={({ isActive }) => 'tabs__tab' + (isActive && !onAbout ? ' active' : '')}
              >
                {t.label}
              </NavLink>
            </li>
            {/* About is a section of the homepage, so this tab jumps to it instead of opening a page */}
            {t.to === '/' && (
              <li>
                <Link to="/#about" className={'tabs__tab' + (onAbout ? ' active' : '')}>
                  About
                </Link>
              </li>
            )}
          </Fragment>
        ))}
      </ul>
    </nav>
  )
}
