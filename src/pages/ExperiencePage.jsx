import EntryList from '../components/EntryList.jsx'
import { allExperience } from '../data/allExperience.js'

export default function ExperiencePage() {
  return <EntryList title="Experience" items={allExperience} basePath="/experience" />
}
