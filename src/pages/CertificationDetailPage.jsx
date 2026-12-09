import EntryDetail from '../components/EntryDetail.jsx'
import { certifications } from '../data/certifications.js'

export default function CertificationDetailPage() {
  return (
    <EntryDetail items={certifications} basePath="/certifications" backLabel="Back to certifications" />
  )
}
