import { TrendingUp, Star, Clock3, Download } from 'lucide-react'

function RankList({ title, icon, items, onOpen, metric }) {
  return (
    <div className="chart-card">
      <h3>{icon} {title}</h3>
      {items.slice(0, 5).map((app, i) => (
        <div key={app.id} className="rank-row" onClick={() => onOpen(app)}>
          <span className={`rank-num ${i === 0 ? 'top' : ''}`}>{i + 1}</span>
          <div className="app-icon" style={{ width: 38, height: 38, borderRadius: 11, fontSize: 19, background: app.color }}>{app.icon}</div>
          <div style={{ minWidth: 0 }}>
            <b>{app.name}</b>
            <small>{app.developer}</small>
          </div>
          <div className="right">{metric(app)}</div>
        </div>
      ))}
    </div>
  )
}

export default function Charts({ apps, onOpen }) {
  const byDownloads = [...apps].sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads))
  const byRating = [...apps].sort((a, b) => b.rating - a.rating)
  const recent = [...apps].slice(0, 8)
  return (
    <div className="charts">
      <RankList title="Top downloads" icon={<TrendingUp size={16} />} items={byDownloads} onOpen={onOpen} metric={(a) => a.downloads} />
      <RankList title="Top rated" icon={<Star size={16} />} items={byRating} onOpen={onOpen} metric={(a) => `★ ${a.rating}`} />
      <RankList title="Recently updated" icon={<Clock3 size={16} />} items={recent} onOpen={onOpen} metric={(a) => a.updated} />
    </div>
  )
}
