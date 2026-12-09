import { Navigate, useParams } from 'react-router-dom'

// Outside Academics is now part of Experience: old links redirect there.
export default function OutsideAcademicsDetailPage() {
  const { slug } = useParams()
  return <Navigate to={`/experience/${slug}`} replace />
}
