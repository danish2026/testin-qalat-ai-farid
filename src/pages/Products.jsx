import { useState } from 'react'
import { allProducts, productCategories } from '../data/products'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'
import { MessageCircle } from 'lucide-react'
import { BRANDING } from '../constants/branding'

const filterTabs = [
  { id: 'all', name: 'All' },
  { id: 'smartphones', name: 'Smartphones' },
  { id: 'keypad-phones', name: 'Keypad Phones' },
  { id: 'laptops', name: 'Laptops' },
  { id: 'desktops', name: 'Desktops' },
  { id: 'tablets', name: 'Tablets' },
  { id: 'smartwatches', name: 'Smart Watches' },
]

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProducts =
    activeFilter === 'all'
      ? allProducts
      : allProducts.filter(
          (product) =>
            product.category.toLowerCase().replace(/\s+/g, '-') === activeFilter
        )

  const whatsappUrl = `https://wa.me/${BRANDING.whatsapp}?text=Hi! I'm looking for a specific product. Can you help me?`

  return (
    <main className="min-h-screen bg-brand-dark pt-32">
      {/* ───────── Page Header with Gradient Background ───────── */}
      <section className="relative py-24 overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-accent/5 via-brand-dark to-brand-dark" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-accent/10 rounded-full blur-[120px]" />
          <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[80px]" />
          <div className="absolute top-10 left-0 w-[250px] h-[250px] bg-brand-accent/5 rounded-full blur-[80px]" />
        </div>

        <div className="section-padding text-center">
          <span className="inline-block px-4 py-1.5 bg-brand-accent/10 text-brand-accent text-xs font-semibold uppercase tracking-widest rounded-full mb-6">
            Browse Collection
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text">Products</span>
          </h1>
          <p className="text-brand-text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Explore our wide range of smartphones, laptops, desktops, tablets, and more
            — all from top brands at the best prices.
          </p>
        </div>
      </section>

      {/* ───────── Category Filter Tabs ───────── */}
      <section className="section-padding pb-4">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                activeFilter === tab.id
                  ? 'bg-brand-accent text-brand-dark border-brand-accent shadow-lg shadow-brand-accent/20'
                  : 'bg-brand-card text-brand-text-muted border-brand-border hover:border-brand-accent/40 hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Active filter result count */}
        <p className="text-brand-text-muted text-sm mt-4 text-center">
          Showing{' '}
          <span className="text-brand-accent font-semibold">{filteredProducts.length}</span>{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
          {activeFilter !== 'all' && (
            <>
              {' '}in{' '}
              <span className="text-white font-medium">
                {filterTabs.find((t) => t.id === activeFilter)?.name}
              </span>
            </>
          )}
        </p>
      </section>

      {/* ───────── Product Grid ───────── */}
      <section className="section-padding py-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-brand-muted flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-brand-text-muted" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
            <p className="text-brand-text-muted mb-6">
              We don&apos;t have any products in this category right now.
            </p>
            <button
              onClick={() => setActiveFilter('all')}
              className="btn-outline"
            >
              View All Products
            </button>
          </div>
        )}
      </section>

      {/* ───────── CTA Section ───────── */}
      <section className="section-padding py-20">
        <div className="glass-card p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 -z-0">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Can&apos;t find what you <span className="gradient-text">need</span>?
            </h2>
            <p className="text-brand-text-muted text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              We carry many more products in-store than what&apos;s listed here. Send us a
              message on WhatsApp and we&apos;ll help you find exactly what you&apos;re looking
              for.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
