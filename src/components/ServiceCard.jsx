import { Link } from 'react-router-dom'
import {
  Smartphone, Laptop, MonitorSmartphone, BatteryCharging,
  Download, HardDrive, ShieldCheck, Cpu, Settings, Gauge, Wrench,
} from 'lucide-react'

const iconMap = {
  Smartphone, Laptop, MonitorSmartphone, BatteryCharging,
  Download, HardDrive, ShieldCheck, Cpu, Settings, Gauge, Wrench,
}

export default function ServiceCard({ service, index }) {
  const IconComponent = iconMap[service.icon] || Wrench

  return (
    <div
      className="glass-card p-6 group hover:border-brand-accent/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-accent/5"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-brand-accent/20 group-hover:scale-110 transition-all duration-500">
        <IconComponent className="w-7 h-7 text-brand-accent" />
      </div>

      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-brand-accent transition-colors">
        {service.name}
      </h3>

      <p className="text-brand-text-muted text-sm leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="flex items-center justify-between text-sm mb-4">
        <span className="text-brand-accent font-semibold">{service.price}</span>
        <span className="text-brand-text-muted">{service.duration}</span>
      </div>

      <Link
        to="/service-booking"
        className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-accent/10 text-brand-accent border border-brand-accent/20 rounded-xl text-sm font-semibold hover:bg-brand-accent hover:text-brand-dark transition-all duration-300"
      >
        Book Now
      </Link>
    </div>
  )
}
