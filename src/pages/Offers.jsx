import { Link } from 'react-router-dom'
import { Tag, ArrowRight, Sparkles } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { offers } from '../data/testimonials'

export default function Offers() {
  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-purple-500/5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="relative section-padding text-center">
          <SectionHeader
            highlight="Deals & Offers"
            title="Exclusive Offers"
            subtitle="Don't miss out on our amazing deals and discounts. Grab them before they're gone!"
          />
        </div>
      </section>

      {/* Offers Grid */}
      <section className="section-padding pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer, index) => (
            <div
              key={offer.id}
              className="glass-card overflow-hidden group hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Gradient Header */}
              <div className={`relative p-6 lg:p-8 bg-gradient-to-r ${offer.gradient}`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-lg mb-3">
                    {offer.badge}
                  </span>
                  <h3 className="text-white text-xl lg:text-2xl font-bold mb-1">{offer.title}</h3>
                  <p className="text-white/90 text-lg font-medium">{offer.subtitle}</p>
                </div>
                {/* Decorative */}
                <div className="absolute top-4 right-4 opacity-20">
                  <Tag className="w-16 h-16 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <p className="text-brand-text-muted text-sm leading-relaxed mb-4">
                  {offer.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-brand-text-muted text-xs">{offer.validTill}</span>
                  <Link
                    to="/contact"
                    className="flex items-center gap-2 text-brand-accent text-sm font-semibold hover:gap-3 transition-all duration-300"
                  >
                    Claim Offer <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="glass-card inline-block p-8 lg:p-12">
            <Sparkles className="w-10 h-10 text-brand-accent mx-auto mb-4" />
            <h3 className="text-white text-2xl font-bold mb-3">Want Exclusive Deals?</h3>
            <p className="text-brand-text-muted mb-6 max-w-md">
              Visit our shop or contact us on WhatsApp to get exclusive deals not listed here!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/products" className="btn-primary">
                Browse Products
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
