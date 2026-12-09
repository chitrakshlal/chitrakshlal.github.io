import EntryDetail from '../components/EntryDetail.jsx'
import { allExperience } from '../data/allExperience.js'

export default function ExperienceDetailPage() {
  return <EntryDetail items={allExperience} basePath="/experience" backLabel="Back to experience" />
}
