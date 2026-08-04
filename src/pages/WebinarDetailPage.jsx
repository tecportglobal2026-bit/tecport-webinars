import { Navigate, useParams } from 'react-router-dom'
import { getWebinarBySlug, resolveWebinarSlug } from '../data/webinars'
import { LandingPage } from './LandingPage'

export function WebinarDetailPage() {
  const { slug: slugFromUrl } = useParams()
  const slug = resolveWebinarSlug(slugFromUrl)

  if (slug !== slugFromUrl) {
    return <Navigate to={`/webinar/${slug}`} replace />
  }

  const webinar = getWebinarBySlug(slug)

  if (!webinar || webinar.comingSoon) {
    return <Navigate to="/" replace />
  }

  return <LandingPage webinar={webinar} />
}
