import { Navigate, Route, Routes } from 'react-router-dom'
import { WebinarsHubPage } from './pages/WebinarsHubPage.jsx'
import { WebinarDetailPage } from './pages/WebinarDetailPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WebinarsHubPage />} />
      <Route path="/webinar/:slug" element={<WebinarDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
