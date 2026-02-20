import { MessageCircle } from 'lucide-react'
import { BRANDING } from '../constants/branding'

export default function ProductCard({ product }) {
  const whatsappUrl = `https://wa.me/${BRANDING.whatsapp}?text=Hi! I'm interested in ${product.name} (${product.price}). Is it available?`

  return (
    <div className="glass-card group overflow-hidden hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-accent/5">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-brand-muted to-brand-card">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-brand-accent text-brand-dark text-xs font-bold rounded-lg">
            {product.badge}
          </span>
        )}
        {product.discount && (
          <span className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
            {product.discount}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 lg:p-5">
        <p className="text-brand-text-muted text-xs font-medium uppercase tracking-wider mb-1">
          {product.brand} &middot; {product.category}
        </p>
        <h3 className="text-white font-semibold text-sm lg:text-base mb-3 line-clamp-2 group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-white font-bold text-lg">{product.price}</span>
          {product.originalPrice && product.originalPrice !== product.price && (
            <span className="text-brand-text-muted text-sm line-through">{product.originalPrice}</span>
          )}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded-xl text-sm font-semibold hover:bg-[#25D366] hover:text-white transition-all duration-300"
        >
          <MessageCircle className="w-4 h-4" />
          Enquire Now
        </a>
      </div>
    </div>
  )
}
