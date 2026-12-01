import { Star, Download, Heart, ShieldCheck, HardDrive } from 'lucide-react'

export function Stars({ rating }) {
  const full = Math.round(rating)
  return (
    <span className="stars" title={`${rating} / 5`}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={13} fill={i <= full ? 'currentColor' : 'none'} strokeWidth={2} />
      ))}
    </span>
  )
}

export default function AppCard({ app, onOpen, isFav, onToggleFav }) {
  return (
    <article className="card" onClick={() => onOpen(app)}>
      <div className="card-top">
        <div className="app-icon sm" style={{ background: app.color }}>{app.icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3>{app.name}</h3>
          <div className="dev">{app.developer}</div>
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Stars rating={app.rating} />
            <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{app.rating}</span>
          </div>
        </div>
        <button
          className={`fav-btn ${isFav ? 'on' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleFav(app.id) }}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p className="tagline">{app.tagline}</p>

      <div className="card-meta">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Download size={13} /> {app.downloads}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><HardDrive size={13} /> {app.size}</span>
        <span>v{app.version}</span>
      </div>

      <div className="card-foot">
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className="chip"><ShieldCheck size={11} style={{ verticalAlign: -1 }} /> FOSS</span>
          {app.formats.map(f => <span key={f} className={`chip ${f === 'XAPK' ? 'xapk' : ''}`}>{f}</span>)}
          <span className="chip lic">{app.license}</span>
        </div>
      </div>
    </article>
  )
}
