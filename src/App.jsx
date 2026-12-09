import { Routes, Route, Navigate } from 'react-router-dom'
import SiteTabs from './components/SiteTabs.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import ExperiencePage from './pages/ExperiencePage.jsx'
import ExperienceDetailPage from './pages/ExperienceDetailPage.jsx'
import OutsideAcademicsPage from './pages/OutsideAcademicsPage.jsx'
import OutsideAcademicsDetailPage from './pages/OutsideAcademicsDetailPage.jsx'
import CertificationsPage from './pages/CertificationsPage.jsx'
import CertificationDetailPage from './pages/CertificationDetailPage.jsx'
import AwardsPage from './pages/AwardsPage.jsx'
import AwardDetailPage from './pages/AwardDetailPage.jsx'

// Each <Route> maps a URL to a page component.
export default function App() {
  return (
    <>
      <SiteTabs />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/experience/:slug" element={<ExperienceDetailPage />} />
          <Route path="/outside-academics" element={<OutsideAcademicsPage />} />
          <Route path="/outside-academics/:slug" element={<OutsideAcademicsDetailPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/certifications/:slug" element={<CertificationDetailPage />} />
          <Route path="/awards" element={<AwardsPage />} />
          <Route path="/awards/:slug" element={<AwardDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
