export default function SectionHeader({ title, subtitle, highlight, center = true }) {
  return (
    <div className={`mb-10 lg:mb-14 ${center ? 'text-center' : ''}`}>
      {highlight && (
        <span className="inline-block px-4 py-1.5 bg-brand-accent/10 text-brand-accent text-xs font-semibold uppercase tracking-widest rounded-full mb-4">
          {highlight}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className={`section-subtitle ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
  )
}
