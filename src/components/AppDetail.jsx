import { X, Download, Heart, Share2, ExternalLink, Check, ShieldCheck, Star, HardDrive, RefreshCw, FileCode2, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { Stars } from './AppCard'

export default function AppDetail({ app, onClose, isFav, onToggleFav, onDownload, toast }) {
  const [copied, setCopied] = useState(false)
  if (!app) return null

  const share = async () => {
    const text = `${app.name} — ${app.tagline} (${app.package})`
    try {
      if (navigator.share) { await navigator.share({ title: app.name, text, url: app.source }) }
      else { await navigator.clipboard.writeText(`${text}\n${app.source}`); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    } catch { /* user cancelled */ }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="modal">
          <div className="modal-hero">
            <button className="close-x" onClick={onClose} aria-label="Close"><X size={18} /></button>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="app-icon lg" style={{ background: app.color }}>{app.icon}</div>
              <div style={{ flex: 1, minWidth: 220 }}>
                <h2 style={{ margin: '0 0 4px', fontSize: 26, letterSpacing: '-.02em' }}>{app.name}</h2>
                <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 8 }}>{app.developer} · <code style={{ fontSize: 12 }}>{app.package}</code></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <Stars rating={app.rating} />
                  <b>{app.rating}</b>
                  <span style={{ color: 'var(--muted)', fontSize: 13 }}>{app.reviews.toLocaleString()} reviews</span>
                  <span className="chip"><ShieldCheck size={11} style={{ verticalAlign: -1 }} /> Verified FOSS</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              {app.formats.map((f, i) => (
                <button key={f} className={`btn ${i === 0 ? 'btn-green' : 'btn-ghost'}`} onClick={() => onDownload(app, f)}>
                  <Download size={16} /> Download {f}
                </button>
              ))}
              <button className={`btn btn-ghost`} onClick={() => onToggleFav(app.id)}>
                <Heart size={16} fill={isFav ? '#f43f5e' : 'none'} color={isFav ? '#f43f5e' : 'currentColor'} /> {isFav ? 'Favorited' : 'Favorite'}
              </button>
              <button className="btn btn-ghost" onClick={share}>
                {copied ? <Check size={16} /> : <Share2 size={16} />} {copied ? 'Copied!' : 'Share'}
              </button>
              <a className="btn btn-ghost" href={app.source} target="_blank" rel="noreferrer">
                <ExternalLink size={16} /> Official source
              </a>
            </div>
          </div>

          <div className="modal-body">
            <div>
              <h4>About this app</h4>
              <p>{app.description}</p>

              <h4>Features</h4>
              <ul className="feat-list">
                {app.features.map(f => <li key={f}><Check size={16} /> {f}</li>)}
              </ul>

              <h4>Screenshots</h4>
              <div className="shots">
                {[0, 1, 2].map(i => (
                  <div key={i} className="shot" style={{ background: `linear-gradient(160deg, ${app.color}, var(--card-2))` }}>
                    <span style={{ filter: 'drop-shadow(0 6px 16px rgba(0,0,0,.4))' }}>{app.icon}</span>
                  </div>
                ))}
              </div>

              <h4>What’s new</h4>
              <p style={{ color: 'var(--muted)' }}>{app.changelog}</p>
            </div>

            <div>
              <div className="panel">
                <h3><FileCode2 size={16} /> App info</h3>
                <table className="info-table">
                  <tbody>
                    <tr><td>Version</td><td>{app.version}</td></tr>
                    <tr><td>Updated</td><td>{app.updated}</td></tr>
                    <tr><td>Size</td><td>{app.size}</td></tr>
                    <tr><td>Downloads</td><td>{app.downloads}</td></tr>
                    <tr><td>License</td><td>{app.license}</td></tr>
                    <tr><td>Formats</td><td>{app.formats.join(' · ')}</td></tr>
                    <tr><td>Category</td><td style={{ textTransform: 'capitalize' }}>{app.category}</td></tr>
                    <tr><td>Android</td><td>7.0+ (API 24+)</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="panel" style={{ marginTop: 16 }}>
                <h3><Smartphone size={16} /> Permissions</h3>
                <div>
                  {app.permissions.map(p => <span key={p} className="perm">{p}</span>)}
                </div>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8, lineHeight: 1.5 }}>
                  Permissions are reviewed from the manifest. FOSS builds never request
                  advertising or analytics SDKs.
                </p>
              </div>

              <div className="panel" style={{ marginTop: 16 }}>
                <h3><RefreshCw size={16} /> Install help</h3>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
                  {app.formats.includes('XAPK')
                    ? 'This app ships as an XAPK bundle (split APKs + assets). Install it with any XAPK installer, or download the single APK for a simpler install.'
                    : 'Download the APK, then tap it to install. On Android 8+, allow “Install unknown apps” for your browser or file manager.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
