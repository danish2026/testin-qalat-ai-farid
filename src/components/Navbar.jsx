import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Smartphone } from 'lucide-react'
import { BRANDING } from '../constants/branding'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Services', path: '/services' },
  { name: 'Accessories', path: '/accessories' },
  { name: 'Offers', path: '/offers' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-xl border-b border-brand-border">
      {/* Top bar */}
      {/* <div className="hidden md:block bg-brand-darker border-b border-brand-border">
        <div className="section-padding flex items-center justify-between py-2 text-sm text-brand-text-muted">
          <span>{BRANDING.hours.display}</span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${BRANDING.phone}`}
              className="flex items-center gap-2 hover:text-brand-accent transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRANDING.phoneDisplay}
            </a>
            <span className="text-brand-border">|</span>
            <a
              href={`tel:${BRANDING.phone2}`}
              className="flex items-center gap-2 hover:text-brand-accent transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRANDING.phone2Display}
            </a>
          </div>
        </div>
      </div> */}

      {/* Main nav */}
      <div className="section-padding">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-brand-accent to-emerald-600 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-brand-accent/30 transition-all duration-300">
              <Smartphone className="w-5 h-5 lg:w-6 lg:h-6 text-brand-dark" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-white">{BRANDING.shopName}</h1>
              <p className="text-[10px] lg:text-xs text-brand-text-muted tracking-wider uppercase hidden sm:block">
                {BRANDING.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-brand-accent bg-brand-accent/10'
                    : 'text-brand-text-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link to="/service-booking" className="hidden sm:inline-flex btn-primary text-sm !px-5 !py-2.5">
              Book Service
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="section-padding pb-6 border-t border-brand-border bg-brand-dark/95 backdrop-blur-xl">
          <div className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-brand-accent bg-brand-accent/10'
                    : 'text-brand-text-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/service-booking"
              onClick={() => setIsOpen(false)}
              className="btn-primary text-sm text-center mt-3"
            >
              Book Service
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
