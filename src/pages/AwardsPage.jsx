import CertificateWall from '../components/CertificateWall.jsx'
import { awards } from '../data/awards.js'

export default function AwardsPage() {
  return <CertificateWall title="Awards" items={awards} basePath="/awards" />
}
