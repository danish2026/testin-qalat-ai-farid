import { useState } from 'react'
import { Calendar, Clock, Wrench, MessageCircle, CheckCircle, Phone } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { services, serviceDeviceTypes } from '../data/services'
import { BRANDING } from '../constants/branding'

export default function ServiceBooking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    deviceType: '',
    deviceBrand: '',
    deviceModel: '',
    serviceType: '',
    issueDescription: '',
    preferredDate: '',
    preferredTime: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center px-4 pt-32">
        <div className="glass-card p-8 lg:p-12 text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-brand-accent" />
          </div>
          <h2 className="text-white text-2xl lg:text-3xl font-bold mb-4">Booking Confirmed!</h2>
          <p className="text-brand-text-muted mb-6">
            Thank you, <span className="text-white font-medium">{formData.name}</span>! Your service booking has been received.
            We'll contact you at <span className="text-white font-medium">{formData.phone}</span> to confirm the appointment.
          </p>
          <div className="glass-card p-4 mb-6 text-left space-y-2 text-sm">
            <p className="text-brand-text-muted">
              <span className="text-white font-medium">Service:</span> {formData.serviceType}
    WhatsApp Us        </p>
            <p className="text-brand-text-muted">
              <span className="text-white font-medium">Device:</span> {formData.deviceBrand} {formData.deviceModel}
            </p>
            {formData.preferredDate && (
              <p className="text-brand-text-muted">
                <span className="text-white font-medium">Preferred Date:</span> {formData.preferredDate}
              </p>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${BRANDING.whatsapp}?text=Hi! I just booked a service for ${formData.serviceType}. My name is ${formData.name}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              
            </a>
            <a
              href={`tel:${BRANDING.phone}`}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand-accent text-brand-dark rounded-xl font-semibold hover:bg-brand-accent-dark transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
          <button
            onClick={() => {
              setSubmitted(false)
              setFormData({
                name: '', phone: '', email: '', deviceType: '', deviceBrand: '',
                deviceModel: '', serviceType: '', issueDescription: '', preferredDate: '', preferredTime: '',
              })
            }}
            className="mt-4 text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
          >
            Book Another Service
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-purple-500/5" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="relative section-padding text-center">
          <SectionHeader
            highlight="Book a Service"
            title="Service Booking"
            subtitle="Schedule your device repair or service appointment. We'll get your device fixed in no time!"
          />
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-6 lg:p-10">
            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Calendar, text: 'Same Day Service Available' },
                { icon: Clock, text: 'Quick Turnaround' },
                { icon: Wrench, text: 'Expert Technicians' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 p-3 bg-brand-accent/5 rounded-xl">
                  <Icon className="w-5 h-5 text-brand-accent shrink-0" />
                  <span className="text-brand-text-muted text-xs font-medium">{text}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div>
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 bg-brand-accent text-brand-dark rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm text-brand-text-muted mb-1.5">Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="input-field" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm text-brand-text-muted mb-1.5">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required className="input-field" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="email" className="block text-sm text-brand-text-muted mb-1.5">Email (Optional)</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="your@email.com" />
                </div>
              </div>

              {/* Device Info */}
              <div>
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 bg-brand-accent text-brand-dark rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                  Device Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="deviceType" className="block text-sm text-brand-text-muted mb-1.5">Device Type *</label>
                    <select id="deviceType" name="deviceType" value={formData.deviceType} onChange={handleChange} required className="input-field">
                      <option value="">Select type</option>
                      {serviceDeviceTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="deviceBrand" className="block text-sm text-brand-text-muted mb-1.5">Brand *</label>
                    <input type="text" id="deviceBrand" name="deviceBrand" value={formData.deviceBrand} onChange={handleChange} required className="input-field" placeholder="e.g. Apple, Samsung" />
                  </div>
                  <div>
                    <label htmlFor="deviceModel" className="block text-sm text-brand-text-muted mb-1.5">Model *</label>
                    <input type="text" id="deviceModel" name="deviceModel" value={formData.deviceModel} onChange={handleChange} required className="input-field" placeholder="e.g. iPhone 15 Pro" />
                  </div>
                </div>
              </div>

              {/* Service Info */}
              <div>
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 bg-brand-accent text-brand-dark rounded-lg flex items-center justify-center text-sm font-bold">3</span>
                  Service Details
                </h3>
                <div>
                  <label htmlFor="serviceType" className="block text-sm text-brand-text-muted mb-1.5">Service Required *</label>
                  <select id="serviceType" name="serviceType" value={formData.serviceType} onChange={handleChange} required className="input-field">
                    <option value="">Select service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>{s.name} ({s.price})</option>
                    ))}
                  </select>
                </div>
                <div className="mt-4">
                  <label htmlFor="issueDescription" className="block text-sm text-brand-text-muted mb-1.5">Describe the Issue *</label>
                  <textarea id="issueDescription" name="issueDescription" value={formData.issueDescription} onChange={handleChange} required rows={4} className="input-field resize-none" placeholder="Please describe the issue you're facing with your device..." />
                </div>
              </div>

              {/* Schedule */}
              <div>
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 bg-brand-accent text-brand-dark rounded-lg flex items-center justify-center text-sm font-bold">4</span>
                  Preferred Schedule (Optional)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm text-brand-text-muted mb-1.5">Preferred Date</label>
                    <input type="date" id="preferredDate" name="preferredDate" value={formData.preferredDate} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-sm text-brand-text-muted mb-1.5">Preferred Time</label>
                    <select id="preferredTime" name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="input-field">
                      <option value="">Select time</option>
                      <option value="9:00 AM - 11:00 AM">9:00 AM - 11:00 AM</option>
                      <option value="11:00 AM - 1:00 PM">11:00 AM - 1:00 PM</option>
                      <option value="1:00 PM - 3:00 PM">1:00 PM - 3:00 PM</option>
                      <option value="3:00 PM - 5:00 PM">3:00 PM - 5:00 PM</option>
                      <option value="5:00 PM - 7:00 PM">5:00 PM - 7:00 PM</option>
                      <option value="7:00 PM - 9:00 PM">7:00 PM - 9:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button type="submit" className="btn-primary w-full justify-center text-base py-4">
                <Calendar className="w-5 h-5" />
                Book Service Appointment
              </button>

              <p className="text-brand-text-muted text-xs text-center">
                By booking, you agree to our terms. We'll confirm your appointment via phone call or WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
