import CertificateWall from '../components/CertificateWall.jsx'
import { certifications } from '../data/certifications.js'

export default function CertificationsPage() {
  return <CertificateWall title="Certifications" items={certifications} basePath="/certifications" />
}
