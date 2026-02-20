import { Link } from 'react-router-dom'
import { Shield, Award, Users, Clock, Target, Heart, ThumbsUp, Zap } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { BRANDING } from '../constants/branding'

const stats = [
  { number: '5000+', label: 'Happy Customers', icon: Users },
  { number: '10+', label: 'Years Experience', icon: Clock },
  { number: '15000+', label: 'Devices Repaired', icon: ThumbsUp },
  { number: '50+', label: 'Product Brands', icon: Award },
]

const values = [
  {
    icon: Shield,
    title: 'Genuine Products',
    description: 'We only sell 100% genuine and authorized products from top brands with valid warranty.',
  },
  {
    icon: Target,
    title: 'Expert Technicians',
    description: 'Our certified technicians have years of experience in repairing all types of devices.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your satisfaction is our top priority. We go the extra mile to ensure you\'re happy.',
  },
  {
    icon: Zap,
    title: 'Quick Turnaround',
    description: 'Most repairs are completed within hours, not days. We value your time as much as you do.',
  },
]

const team = [
  { name: 'Mahroof', role: 'Manager', avatar: 'MH' },
  { name: 'Niyas', role: 'Technical Engineer', avatar: 'NY' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-blue-500/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="relative section-padding text-center">
          <SectionHeader
            highlight="About Us"
            title="Our Story"
            subtitle="Learn about our journey, our mission, and the team behind Qalat Al Farid."
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="glass-card overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=400&fit=crop"
                alt="Qalat Al Farid Store"
                className="w-full h-80 lg:h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-accent/10 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-brand-accent/10 text-brand-accent text-xs font-semibold uppercase tracking-widest rounded-full mb-4">
              Who We Are
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Your Trusted Tech Partner in Al Ain
            </h2>
            <div className="space-y-4 text-brand-text-muted leading-relaxed">
              <p>
                {BRANDING.fullName} started with a simple mission — to provide high-quality computer services,
                mobile repair, CCTV, networking, and IT solutions at honest prices. We have grown into one
                of the most trusted tech service providers in {BRANDING.address.city}, UAE.
              </p>
              <p>
                From CCTV and security systems to smart home automation, POS solutions, and networking — we
                provide end-to-end IT services for homes and businesses across Al Ain and the UAE.
              </p>
              <p>
                Our team of certified technicians and knowledgeable sales staff are passionate about technology
                and committed to providing you with the best experience possible.
              </p>
            </div>
            <div className="mt-8">
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding py-16 border-y border-brand-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center">
                <Icon className="w-8 h-8 text-brand-accent mx-auto mb-3" />
                <p className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{stat.number}</p>
                <p className="text-brand-text-muted text-sm">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Values */}
      <section className="section-padding py-20">
        <SectionHeader
          highlight="Our Values"
          title="Why Choose Us"
          subtitle="We stand by our core values that set us apart from the competition."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.title} className="glass-card p-6 text-center group hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-1">
                <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-accent/20 group-hover:scale-110 transition-all duration-500">
                  <Icon className="w-7 h-7 text-brand-accent" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-brand-text-muted text-sm leading-relaxed">{value.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Team */}
      <section className="section-padding pb-20">
        <SectionHeader
          highlight="Our Team"
          title="Meet the Experts"
          subtitle="The dedicated team behind Qalat Al Farid working hard to serve you better."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="glass-card p-6 text-center group hover:border-brand-accent/30 transition-all duration-500">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-accent to-emerald-600 flex items-center justify-center mx-auto mb-4 text-brand-dark font-bold text-xl group-hover:scale-110 transition-transform duration-500">
                {member.avatar}
              </div>
              <h3 className="text-white font-semibold mb-1">{member.name}</h3>
              <p className="text-brand-text-muted text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding pb-20">
        <div className="glass-card bg-gradient-to-r from-brand-accent/10 to-emerald-500/10 p-8 lg:p-14 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Experience the Qalat Al Farid Difference?
          </h2>
          <p className="text-brand-text-muted max-w-xl mx-auto mb-8">
            Visit our store or reach out to us. We're always happy to help you find the perfect device or fix your existing one.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products" className="btn-primary">
              Browse Products
            </Link>
            <Link to="/service-booking" className="btn-outline">
              Book a Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
