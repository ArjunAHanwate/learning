import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants'

export default function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <p>That page does not exist.</p>
      <Link to={ROUTES.HOME}>Back home</Link>
    </section>
  )
}
