import EntryList from '../components/EntryList.jsx'
import { projects } from '../data/projects.js'

export default function ProjectsPage() {
  // Projects show in the order they are listed in projects.js (best first), not by date,
  // each with a painted photo from its own page beside the card.
  return <EntryList title="Projects" items={projects} basePath="/projects" sortable={false} withPhotos />
}
