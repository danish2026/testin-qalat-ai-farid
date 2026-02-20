import { Star } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="glass-card p-6 hover:border-brand-accent/20 transition-all duration-500">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-brand-muted'
            }`}
          />
        ))}
      </div>

      <p className="text-brand-text text-sm leading-relaxed mb-5 italic">
        "{testimonial.review}"
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-emerald-600 flex items-center justify-center text-brand-dark font-bold text-sm">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-white font-medium text-sm">{testimonial.name}</p>
          <p className="text-brand-text-muted text-xs">{testimonial.service}</p>
        </div>
      </div>
    </div>
  )
}
