import EntryDetail from '../components/EntryDetail.jsx'
import { projects } from '../data/projects.js'

export default function ProjectDetailPage() {
  return <EntryDetail items={projects} basePath="/projects" backLabel="Back to projects" />
}
