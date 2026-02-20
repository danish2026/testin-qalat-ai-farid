import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { BRANDING } from '../constants/branding'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', phone: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: BRANDING.address.full,
      action: { label: 'Get Directions', href: BRANDING.googleMapsLink },
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: BRANDING.phoneDisplay,
      action: { label: 'Call Now', href: `tel:${BRANDING.phone}` },
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: BRANDING.email,
      action: { label: 'Send Email', href: `mailto:${BRANDING.email}` },
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: BRANDING.hours.display,
      action: null,
    },
  ]

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-blue-500/5" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="relative section-padding text-center">
          <SectionHeader
            highlight="Get in Touch"
            title="Contact Us"
            subtitle="Have a question or need help? We'd love to hear from you. Reach out to us through any of the channels below."
          />
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-padding pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info) => {
            const Icon = info.icon
            return (
              <div key={info.title} className="glass-card p-6 text-center group hover:border-brand-accent/30 transition-all duration-500">
                <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-accent/20 group-hover:scale-110 transition-all duration-500">
                  <Icon className="w-7 h-7 text-brand-accent" />
                </div>
                <h3 className="text-white font-semibold mb-2">{info.title}</h3>
                <p className="text-brand-text-muted text-sm mb-3">{info.content}</p>
                {info.action && (
                  <a
                    href={info.action.href}
                    target={info.action.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-brand-accent text-sm font-medium hover:underline"
                  >
                    {info.action.label}
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="glass-card p-6 lg:p-8">
            <h3 className="text-white text-2xl font-bold mb-2">Send Us a Message</h3>
            <p className="text-brand-text-muted text-sm mb-6">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            {submitted && (
              <div className="mb-6 p-4 bg-brand-accent/10 border border-brand-accent/30 rounded-xl text-brand-accent text-sm">
                Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-brand-text-muted mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-brand-text-muted mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-brand-text-muted mb-1.5">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm text-brand-text-muted mb-1.5">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Product inquiry, Service request, etc."
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-brand-text-muted mb-1.5">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="glass-card overflow-hidden">
            <iframe
              src={BRANDING.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Qalat Al Farid Location"
            />
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="section-padding pb-20">
        <div className="glass-card bg-gradient-to-r from-[#25D366]/10 to-[#128C7E]/10 p-8 lg:p-12 text-center">
          <MessageCircle className="w-12 h-12 text-[#25D366] mx-auto mb-4" />
          <h3 className="text-white text-2xl font-bold mb-3">Prefer WhatsApp?</h3>
          <p className="text-brand-text-muted mb-6 max-w-md mx-auto">
            Chat with us directly on WhatsApp for quick responses and easy communication.
          </p>
          <a
            href={`https://wa.me/${BRANDING.whatsapp}?text=Hi! I have a question about your products/services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20bd5a] transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
