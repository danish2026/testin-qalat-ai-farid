import { Link } from 'react-router-dom'
import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'
import SectionHeader from '../components/SectionHeader'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { BRANDING } from '../constants/branding'

const steps = [
  {
    number: 1,
    title: 'Contact Us',
    description: 'Reach out via phone, WhatsApp, or book online. Tell us about your device issue.',
  },
  {
    number: 2,
    title: 'Diagnosis',
    description: 'Our expert technicians will diagnose the problem and provide a transparent quote.',
  },
  {
    number: 3,
    title: 'Repair',
    description: 'We fix your device using genuine parts with precision and care. Most repairs done same-day.',
  },
  {
    number: 4,
    title: 'Pickup',
    description: 'Collect your fully tested device with a service warranty. Good as new!',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen bg-brand-dark pt-32">
      {/* ───────── Page Header ───────── */}
      <section className="relative py-24 overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-accent/10 rounded-full blur-[120px]" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[80px]" />
        </div>

        <div className="section-padding text-center">
          <span className="inline-block px-4 py-1.5 bg-brand-accent/10 text-brand-accent text-xs font-semibold uppercase tracking-widest rounded-full mb-6">
            What We Offer
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-brand-text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Expert repair and service for all your devices. From screen replacements to
            performance optimization, we deliver quality solutions with fast turnaround times.
          </p>
        </div>
      </section>

      {/* ───────── Services Grid ───────── */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <SectionHeader
            highlight="Our Expertise"
            title="All Services"
            subtitle="Browse our comprehensive range of repair and service solutions for mobile phones, laptops, and computers."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── How It Works ───────── */}
      <section className="py-16 lg:py-24 border-t border-brand-border">
        <div className="section-padding">
          <SectionHeader
            highlight="Simple Process"
            title="How It Works"
            subtitle="Getting your device repaired is easy. Just follow these four simple steps and we'll take care of the rest."
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mt-12">
            {/* Connecting line (desktop only) */}
            <div className="hidden lg:block absolute top-10 left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-0.5 bg-gradient-to-r from-brand-accent/40 via-brand-accent/20 to-brand-accent/40" />

            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                {/* Numbered circle */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-brand-accent/10 border-2 border-brand-accent/30 flex items-center justify-center mb-6 group">
                  <span className="text-2xl font-bold gradient-text">{step.number}</span>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-brand-accent/10 animate-ping opacity-20" />
                </div>

                {/* Step content */}
                <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-brand-text-muted text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>

                {/* Arrow between steps (mobile / tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden mt-6 text-brand-accent/30">
                    <ArrowRight className="w-5 h-5 rotate-90 sm:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA Section ───────── */}
      <section className="py-16 lg:py-24 border-t border-brand-border">
        <div className="section-padding">
          <div className="glass-card p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] -z-0" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Need a <span className="gradient-text">repair?</span>
              </h2>
              <p className="text-brand-text-muted text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Don't let a broken device slow you down. Book a service today or chat with us
                on WhatsApp for instant assistance.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/service-booking" className="btn-primary">
                  Book Service
                  <ArrowRight className="w-5 h-5" />
                </Link>

                {/* <a
                  href={`https://wa.me/${BRANDING.whatsapp}?text=Hi%20${BRANDING.shopName},%20I%20need%20a%20repair%20service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
