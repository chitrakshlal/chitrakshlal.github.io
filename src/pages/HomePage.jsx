import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AboutMe from '../components/AboutMe.jsx'
import Scribble from '../components/Scribble.jsx'
import RunwayTimeline from '../components/RunwayTimeline.jsx'
import { journey } from '../data/journey.js'
import HomeShowcase from '../components/HomeShowcase.jsx'
import { projects } from '../data/projects.js'
import { allExperience } from '../data/allExperience.js'
import { certifications } from '../data/certifications.js'
import { awards } from '../data/awards.js'

export default function HomePage() {
  // The "About" tab links to /#about: jump straight to the About Me section (no smooth scroll).
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
  }, [hash])

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          {/* Welcome line sits above the name and reads into it: "Welcome, I'm / Chitraksh Lal" */}
          <p className="hero__welcome">Welcome, I'm</p>
          <h1 className="hero__name">Chitraksh Lal</h1>
          <p className="hero__tagline">
            Aeronautical Engineering student focused on aircraft maintenance, composite repair and
            leveraging digital tools for MRO
          </p>
          <p className="hero__intro">
            I design, analyse and build engineering projects, from CAD and simulation to working
            prototypes.
          </p>
        </div>
        <img
          className="hero__photo"
          src="/home/portrait.jpg"
          alt="Portrait of Chitraksh Lal"
          width="400"
          height="400"
        />
      </section>

      <AboutMe />

      <section className="journey" aria-labelledby="journey-heading">
        <h2 id="journey-heading" className="journey__heading">
          <Scribble>{'Flight Path: Education & Experience'}</Scribble>
        </h2>
        <RunwayTimeline items={journey} />
      </section>

      {/* After the Flight Path: Projects, Experience, Certifications and Awards as
          full-width bands (soft / darker, alternating). Projects and Experience show
          3 hand-picked entries (featured) alternating left and right; Certifications
          and Awards are moving galleries. Each ends with a button to the full page. */}
      <div className="flow">
        <HomeShowcase
          id="home-projects"
          title="Projects I Have Taken On"
          items={projects}
          basePath="/projects"
          featured={[
            'a330-landing-gear-bushing-storage-redesign',
            'glider-design-and-fabrication',
            'launcher-design-and-fabrication',
          ]}
          allLabel="Check out all projects"
          withImage
          photo="/home/workshop.jpg"
          photoAlt="Chitraksh Lal marking out sheet metal at a workshop bench"
          photoSize={[1200, 1600]}
          photoFocus={[0.5, 0.6]}
          photoSlant={-70}
        />
        <HomeShowcase
          id="home-experience"
          title="Experience"
          items={allExperience}
          basePath="/experience"
          featured={['sip-project-presentation', 'mro-exposure', 'anti-drug-jam-2026']}
          allLabel="Check out all experience"
          startRight
          photo="/home/showcase.webp"
          photoAlt="Chitraksh Lal speaking with visitors at a showcase booth"
          photoSize={[800, 600]}
        />
        <HomeShowcase
          id="home-certifications"
          title="Certifications"
          items={certifications}
          basePath="/certifications"
          allLabel="Check out all certifications"
          gallery
        />
        <HomeShowcase
          id="home-awards"
          title="Awards"
          items={awards}
          basePath="/awards"
          allLabel="Check out all awards"
          gallery
        />
      </div>
    </>
  )
}
