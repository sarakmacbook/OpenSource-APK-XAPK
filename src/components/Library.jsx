import { Heart, Download, PackageOpen, Trash2 } from 'lucide-react'
import AppCard from './AppCard'

export default function Library({ favorites, downloaded, customApps, onOpen, onToggleFav, onRemoveCustom, onClearDownloaded }) {
  const favApps = favorites
  return (
    <div className="container">
      <div className="section-title">
        <div>
          <h2><Heart size={22} /> My Library</h2>
          <p>Your favorites, downloads and uploaded files — saved in this browser.</p>
        </div>
      </div>

      <h3 style={{ margin: '8px 0 12px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Heart size={16} /> Favorites ({favApps.length})</h3>
      {favApps.length === 0 ? (
        <div className="empty"><b>No favorites yet</b>Tap the heart on any app to save it here.</div>
      ) : (
        <div className="grid">
          {favApps.map(app => (
            <AppCard key={app.id} app={app} onOpen={onOpen} isFav={true} onToggleFav={onToggleFav} />
          ))}
        </div>
      )}

      <h3 style={{ margin: '28px 0 12px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Download size={16} /> Downloaded ({downloaded.length})</h3>
      {downloaded.length === 0 ? (
        <div className="empty"><b>Nothing downloaded yet</b>Hit “Download APK” on any app and it will show up here.</div>
      ) : (
        <>
          <div className="grid">
            {downloaded.map(d => (
              <div key={d.key} className="card" style={{ cursor: 'default' }}>
                <div className="card-top">
                  <div className="app-icon sm" style={{ background: d.color }}>{d.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3>{d.name}</h3>
                    <div className="dev">{d.format} · {d.when}</div>
                  </div>
                  <span className="chip">{d.format}</span>
                </div>
                <p className="tagline">{d.package}</p>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 12 }} onClick={onClearDownloaded}>
            <Trash2 size={14} /> Clear download history
          </button>
        </>
      )}

      <h3 style={{ margin: '28px 0 12px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}><PackageOpen size={16} /> Uploaded files ({customApps.length})</h3>
      {customApps.length === 0 ? (
        <div className="empty"><b>No uploaded files</b>Use the Analyzer to inspect an APK/XAPK and add it here.</div>
      ) : (
        <div className="grid">
          {customApps.map(app => (
            <AppCard key={app.id} app={app} onOpen={onOpen} isFav={false} onToggleFav={() => {}} />
          ))}
        </div>
      )}
    </div>
  )
}
