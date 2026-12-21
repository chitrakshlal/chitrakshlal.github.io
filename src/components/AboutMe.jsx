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
        During my internship, I work with Excel VBA and macros to build planning and inventory tools
        for the CNC bushing cell, including a macro-enabled raw bar stock inventory with automated
        audit sheet export. I am also well versed in key Excel functions such as XLOOKUP, VLOOKUP,
        HLOOKUP, SUMIF and conditional formatting, which I use to link multi-sheet provisioning
        plans and flag raw bar shortages automatically.
      </p>
      <p>
        Outside my diploma, I build personal projects that apply software and AI to engineering problems,
        including RAG systems, machine learning, full stack applications and digital twins, using
        Python, C++, TypeScript, LangChain, ChromaDB, Hugging Face embeddings, Next.js and FastAPI.
      </p>
      <p>
        The engineering industry keeps changing, and I want to stay versatile with it. I make a habit
        of upskilling myself, picking up new tools and skills and applying them to real problems
        rather than just learning them on paper.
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
