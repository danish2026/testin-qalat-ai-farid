import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShoppingBag,
  Wrench,
  Shield,
  Award,
  IndianRupee,
  Zap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  Sparkles,
  Monitor,
  Smartphone,
  Cpu,
} from 'lucide-react'
import { BRANDING } from '../constants/branding'
import { productCategories, featuredProducts } from '../data/products'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import ProductCard from '../components/ProductCard'
import CategoryCard from '../components/CategoryCard'
import TestimonialCard from '../components/TestimonialCard'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'

export default function Home() {
  const highlightedServices = services.slice(0, 4)

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Genuine Products',
      description:
        'Every product we sell is 100% authentic with manufacturer warranty. No refurbished or duplicate items.',
    },
    {
      icon: Wrench,
      title: 'Expert Repairs',
      description:
        'Our certified technicians have 10+ years of experience repairing all major brands and devices.',
    },
    {
      icon: IndianRupee,
      title: 'Best Prices',
      description:
        'We offer the most competitive prices in the region. Price match guarantee on all products.',
    },
    {
      icon: Zap,
      title: 'Quick Service',
      description:
        'Most repairs completed within hours, not days. Walk-in service available with no prior appointment.',
    },
  ]

  return (
    <main className="min-h-screen bg-brand-dark">
      {/* ============================== */}
      {/* HERO BANNER                    */}
      {/* ============================== */}
      <section className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Large gradient orb - top right */}
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-brand-accent/20 to-emerald-600/5 blur-3xl animate-pulse" />
          {/* Medium gradient orb - bottom left */}
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-teal-500/10 to-cyan-400/5 blur-3xl animate-pulse animate-delay-300" />
          {/* Small accent orb - center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-brand-accent/5 to-emerald-500/5 blur-2xl animate-pulse animate-delay-500" />

          {/* Floating geometric shapes */}
          <div className="absolute top-20 left-[15%] w-20 h-20 border border-brand-accent/10 rounded-2xl rotate-12 animate-bounce" style={{ animationDuration: '6s' }} />
          <div className="absolute top-40 right-[20%] w-14 h-14 border border-emerald-400/10 rounded-full animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }} />
          <div className="absolute bottom-32 left-[25%] w-10 h-10 bg-brand-accent/5 rounded-lg rotate-45 animate-bounce" style={{ animationDuration: '7s', animationDelay: '2s' }} />
          <div className="absolute bottom-48 right-[10%] w-16 h-16 border border-teal-400/8 rounded-2xl -rotate-12 animate-bounce" style={{ animationDuration: '9s', animationDelay: '0.5s' }} />

          {/* Grid lines overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(rgba(0,212,170,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.3) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative section-padding py-32 sm:py-40 lg:py-48">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span className="text-brand-accent text-sm font-medium">
                {BRANDING.address.city}'s Trusted Tech Destination
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Welcome to{' '}
              <span className="gradient-text">{BRANDING.shopName}</span>
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-xl lg:text-2xl text-brand-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              {BRANDING.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/products" className="btn-primary text-base px-8 py-4">
                <ShoppingBag className="w-5 h-5" />
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/service-booking" className="btn-outline text-base px-8 py-4">
                <Wrench className="w-5 h-5" />
                Book Service
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-brand-text-muted text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-brand-accent" />
                <span>Genuine Products</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand-accent" />
                <span>Certified Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-accent" />
                <span>Same Day Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-dark to-transparent" />
      </section>

      {/* ============================== */}
      {/* PRODUCT CATEGORIES              */}
      {/* ============================== */}
      <section className="section-padding py-20 lg:py-28">
        <SectionHeader
          highlight="Browse"
          title="Shop by Category"
          subtitle="Find exactly what you need from our wide range of mobile phones, laptops, computers, and smart devices."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {productCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              linkTo={`/products?category=${category.id}`}
            />
          ))}
        </div>
      </section>

      {/* ============================== */}
      {/* FEATURED PRODUCTS               */}
      {/* ============================== */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent via-brand-accent/[0.02] to-transparent">
        <div className="section-padding">
          <SectionHeader
            highlight="Featured"
            title="Trending Products"
            subtitle="Handpicked selection of the latest and most popular gadgets at unbeatable prices."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="btn-outline inline-flex items-center gap-2"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* REPAIR & SERVICE                */}
      {/* ============================== */}
      <section className="section-padding py-20 lg:py-28">
        <SectionHeader
          highlight="Services"
          title="Repair & Service Center"
          subtitle="Professional repair services for all your devices. Fast turnaround times with genuine parts and expert technicians."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {highlightedServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/services"
            className="btn-primary"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/service-booking"
            className="btn-outline"
          >
            Book a Service
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ============================== */}
      {/* WHY CHOOSE US                   */}
      {/* ============================== */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-brand-accent/5 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative section-padding">
          <SectionHeader
            highlight="Why Us"
            title={
              <>
                Why Choose <span className="gradient-text">{BRANDING.shopName}</span>
              </>
            }
            subtitle="We are committed to providing the best products and services with complete transparency and customer satisfaction."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {whyChooseUs.map((feature, index) => {
              const IconComp = feature.icon
              return (
                <div
                  key={index}
                  className="glass-card p-6 lg:p-8 text-center group hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-accent/5"
                >
                  <div className="w-16 h-16 mx-auto bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-accent/20 group-hover:scale-110 transition-all duration-500">
                    <IconComp className="w-8 h-8 text-brand-accent" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-brand-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CUSTOMER TESTIMONIALS           */}
      {/* ============================== */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent via-brand-accent/[0.02] to-transparent">
        <div className="section-padding">
          <SectionHeader
            highlight="Testimonials"
            title="What Our Customers Say"
            subtitle="Don't just take our word for it. Here's what our valued customers have to say about their experience."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CONTACT INFO STRIP              */}
      {/* ============================== */}
      <section className="py-16 lg:py-20 border-t border-brand-border">
        <div className="section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Address */}
            <div className="glass-card p-6 flex items-start gap-4 group hover:border-brand-accent/20 transition-all duration-500">
              <div className="w-12 h-12 shrink-0 bg-brand-accent/10 rounded-xl flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                <MapPin className="w-6 h-6 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm mb-1">Visit Us</h4>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  {BRANDING.address.full}
                </p>
                <a
                  href={BRANDING.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-accent text-xs font-medium mt-2 hover:underline"
                >
                  Get Directions
                  <ChevronRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="glass-card p-6 flex items-start gap-4 group hover:border-brand-accent/20 transition-all duration-500">
              <div className="w-12 h-12 shrink-0 bg-brand-accent/10 rounded-xl flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                <Phone className="w-6 h-6 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm mb-1">Call Us</h4>
                <a
                  href={`tel:${BRANDING.phone}`}
                  className="text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  {BRANDING.phoneDisplay}
                </a>
                <p className="text-brand-text-muted text-xs mt-1">
                  {BRANDING.hours.display}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="glass-card p-6 flex items-start gap-4 group hover:border-brand-accent/20 transition-all duration-500">
              <div className="w-12 h-12 shrink-0 bg-brand-accent/10 rounded-xl flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                <Mail className="w-6 h-6 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm mb-1">Email Us</h4>
                <a
                  href={`mailto:${BRANDING.email}`}
                  className="text-brand-text-muted text-sm hover:text-brand-accent transition-colors"
                >
                  {BRANDING.email}
                </a>
                <p className="text-brand-text-muted text-xs mt-1">
                  We reply within 24 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
