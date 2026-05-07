import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import GolaLogo from './GolaLogo'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Custom Build', to: '/custom-build' },
    { label: 'Prebuilt PCs', to: '/prebuilt' },
    { label: 'Services', to: '/services' },
  ]

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <GolaLogo size={42} />
          <span className="navbar__brand">GOLA <strong>SERVICES</strong></span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__nav">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar__link${location.pathname === l.to ? ' active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Auth */}
        <div className="navbar__auth">
          <Link to="/login" className="btn btn-ghost btn--sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn--sm">Register</Link>
        </div>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile animate-fadeIn">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar__mobile-link${location.pathname === l.to ? ' active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="navbar__mobile-auth">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
