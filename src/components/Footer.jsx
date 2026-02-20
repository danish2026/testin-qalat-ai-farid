import { Link } from 'react-router-dom'
import { Smartphone, MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react'
import { BRANDING } from '../constants/branding'

export default function Footer() {
  return (
    <footer className="bg-brand-darker border-t border-brand-border">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-accent to-emerald-600 rounded-xl flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-brand-dark" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{BRANDING.shopName}</h3>
                <p className="text-xs text-brand-text-muted">{BRANDING.tagline}</p>
              </div>
            </Link>
            <p className="text-brand-text-muted text-sm leading-relaxed mb-6">
              {BRANDING.description}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: BRANDING.social.instagram, label: 'Instagram' },
                { icon: Facebook, href: BRANDING.social.facebook, label: 'Facebook' },
                { icon: Youtube, href: BRANDING.social.youtube, label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 bg-brand-muted rounded-xl flex items-center justify-center text-brand-text-muted hover:bg-brand-accent hover:text-brand-dark transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Products', path: '/products' },
                { name: 'Services', path: '/services' },
                { name: 'Accessories', path: '/accessories' },
                { name: 'Offers & Deals', path: '/offers' },
                { name: 'Book a Service', path: '/service-booking' },
                { name: 'About Us', path: '/about' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-brand-text-muted text-sm hover:text-brand-accent transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5">Our Services</h4>
            <ul className="space-y-3">
              {[
                'Mobile Repair',
                'Laptop Chip Level Service',
                'CCTV Installation',
                'Networking',
                'Smart Home Service',
                'POS & Barcode System',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-brand-text-muted text-sm hover:text-brand-accent transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={BRANDING.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-accent" />
                  {BRANDING.address.full}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRANDING.phone}`}
                  className="flex items-center gap-3 text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-brand-accent" />
                  {BRANDING.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRANDING.phone2}`}
                  className="flex items-center gap-3 text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-brand-accent" />
                  {BRANDING.phone2Display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRANDING.email}`}
                  className="flex items-center gap-3 text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-brand-accent" />
                  {BRANDING.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-brand-text-muted text-sm">
                <Clock className="w-4 h-4 shrink-0 text-brand-accent" />
                {BRANDING.hours.display}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border">
        <div className="section-padding py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-brand-text-muted">
          <p>&copy; {new Date().getFullYear()} {BRANDING.fullName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
