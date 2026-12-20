import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { env } from '@/config'
import { useTheme } from '@/context'
import { Button } from '@/components/ui'

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <strong className="header__brand">{env.appName}</strong>

      <nav className="header__nav">
        <NavLink to={ROUTES.HOME}>Home</NavLink>
        <NavLink to={ROUTES.TODOS}>Todos</NavLink>
      </nav>

      <Button variant="secondary" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark' : 'Light'} mode
      </Button>
    </header>
  )
}
