import { Sparkles, Download, ShieldCheck, Star, HardDrive, ArrowRight, Package } from 'lucide-react'
import { Stars } from './AppCard'

export default function Hero({ featured, totalApps, onOpen, onBrowse, onAnalyzer }) {
  return (
    <section className="hero">
      <div>
        <span className="eyebrow"><Sparkles size={13} /> 100% Free &amp; Open Source</span>
        <h1>Android apps you can<br /><span className="grad">trust, inspect &amp; own.</span></h1>
        <p>
          Browse verified open-source APK &amp; XAPK builds from F-Droid and GitHub releases.
          No ads, no tracking, no vendor lock-in — every app ships with its license,
          permissions and reproducible-build provenance.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onBrowse}><Package size={16} /> Browse apps <ArrowRight size={16} /></button>
          <button className="btn btn-ghost" onClick={onAnalyzer}><ShieldCheck size={16} /> Inspect an APK / XAPK</button>
        </div>
        <div className="stats-row">
          <div className="stat"><b>{totalApps}</b><span>Open-source apps</span></div>
          <div className="stat"><b>100%</b><span>FOSS licensed</span></div>
          <div className="stat"><b>APK + XAPK</b><span>Split bundles</span></div>
          <div className="stat"><b>0</b><span>Ads or trackers</span></div>
        </div>
      </div>

      {featured && (
        <div className="spotlight">
          <div className="spotlight-head">
            <span>⭐ Featured pick</span>
            <span className="chip">Editor’s choice</span>
          </div>
          <div className="spotlight-app">
            <div className="app-icon" style={{ background: featured.color }}>{featured.icon}</div>
            <div>
              <h3>{featured.name}</h3>
              <p>{featured.tagline}</p>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Stars rating={featured.rating} />
                <span style={{ fontSize: 13, fontWeight: 700 }}>{featured.rating}</span>
                <span style={{ fontSize: 12, color: 'var(--muted)' }}>({featured.reviews.toLocaleString()} reviews)</span>
              </div>
            </div>
          </div>
          <div className="meta-row">
            <span><Download size={14} /> {featured.downloads} downloads</span>
            <span><HardDrive size={14} /> {featured.size}</span>
            <span><ShieldCheck size={14} /> {featured.license}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-green btn-sm" onClick={() => onOpen(featured)}><Download size={15} /> Download {featured.formats[0]}</button>
            <button className="btn btn-ghost btn-sm" onClick={() => onOpen(featured)}>View details</button>
          </div>
        </div>
      )}
    </section>
  )
}
