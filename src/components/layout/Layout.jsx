import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import './Layout.css'

/**
 * The shell every page renders inside.
 * <Outlet /> is where react-router drops the matched page component.
 */
export function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
