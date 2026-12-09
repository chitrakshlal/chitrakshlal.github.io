import { Navigate } from 'react-router-dom'

// Outside Academics is now part of Experience: old links redirect there.
export default function OutsideAcademicsPage() {
  return <Navigate to="/experience" replace />
}
