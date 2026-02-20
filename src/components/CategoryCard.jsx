import { Link } from 'react-router-dom'
import {
  Smartphone, Phone, Laptop, Monitor, Tablet, Watch,
  Headphones, Zap, Battery, Shield, Package,
} from 'lucide-react'

const iconMap = {
  Smartphone, Phone, Laptop, Monitor, Tablet, Watch,
  Headphones, Zap, Battery, Shield, Package,
}

export default function CategoryCard({ category, linkTo = '/products' }) {
  const IconComponent = iconMap[category.icon] || Package

  return (
    <Link
      to={linkTo}
      className="glass-card group p-5 flex flex-col items-center text-center hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-accent/5 cursor-pointer"
    >
      <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-accent/20 group-hover:scale-110 transition-all duration-500">
        <IconComponent className="w-8 h-8 text-brand-accent" />
      </div>
      <h3 className="text-white font-semibold text-sm mb-1 group-hover:text-brand-accent transition-colors">
        {category.name}
      </h3>
      {category.description && (
        <p className="text-brand-text-muted text-xs">{category.description}</p>
      )}
    </Link>
  )
}
