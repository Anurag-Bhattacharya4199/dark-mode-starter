import { ThemeToggle } from './ThemeToggle'
import './Header.css'

export function Header() {
  return (
    <header className="header">
      <span className="header__title">Dark Mode Starter</span>
      <ThemeToggle />
    </header>
  )
}
