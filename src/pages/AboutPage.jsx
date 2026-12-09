import Scribble from '../components/Scribble.jsx'
import { AboutText } from '../components/AboutMe.jsx'

export default function AboutPage() {
  return (
    <section className="about-page">
      <div className="list-header">
        <h1 className="page-title"><Scribble>About Me</Scribble></h1>
      </div>
      <AboutText />
    </section>
  )
}
