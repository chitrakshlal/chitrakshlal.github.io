import Scribble from './Scribble.jsx'

// The About Me paragraphs, shown in the homepage About Me section.
export function AboutText() {
  return (
    <div className="about__text">
      <p>
        I am a final year Aeronautical Engineering student at Singapore Polytechnic, specialising
        in aircraft maintenance and composite repair, and currently interning at Safran Landing
        Systems.
      </p>
      <p>
        I take designs from CAD model to analysis using CATIA (Part Design, Assembly Design, DMU
        Kinematics &amp; more), Autodesk Inventor, AutoCAD, SimScale (FEA) and Blender.
      </p>
      <p>
        Outside my diploma, I build personal projects that apply software and AI to engineering problems,
        including RAG systems, machine learning, full stack applications and digital twins, using
        Python, C++, TypeScript, LangChain, ChromaDB, Hugging Face embeddings, Next.js and FastAPI.
      </p>
    </div>
  )
}

// Homepage About Me section: a full-width band under the hero, like the sections further down.
export default function AboutMe() {
  return (
    <section id="about" className="showcase about" aria-labelledby="about-heading">
      <h2 id="about-heading" className="showcase__heading"><Scribble>About Me</Scribble></h2>
      <AboutText />
    </section>
  )
}
