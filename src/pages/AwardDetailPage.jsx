import EntryDetail from '../components/EntryDetail.jsx'
import { awards } from '../data/awards.js'

export default function AwardDetailPage() {
  return <EntryDetail items={awards} basePath="/awards" backLabel="Back to awards" />
}
