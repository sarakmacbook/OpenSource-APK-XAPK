import { useEffect, useMemo, useState } from 'react'
import { SearchX, CheckCircle2, Github, ShieldCheck, Package, Layers } from 'lucide-react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import AppCard from './components/AppCard.jsx'
import AppDetail from './components/AppDetail.jsx'
import Analyzer from './components/Analyzer.jsx'
import Library from './components/Library.jsx'
import Charts from './components/Charts.jsx'
import { APPS, CATEGORIES, LICENSES } from './data/apps.js'

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch { return fallback }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch { /* quota */ }
}

export default function App() {
  const [view, setView] = useState('browse')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [license, setLicense] = useState('All licenses')
  const [sort, setSort] = useState('featured')
  const [selected, setSelected] = useState(null)
  const [theme, setTheme] = useState(() => load('theme', 'dark'))
  const [favorites, setFavorites] = useState(() => load('favs', []))
  const [downloaded, setDownloaded] = useState(() => load('downloads', []))
  const [customApps, setCustomApps] = useState(() => load('customApps', []))
  const [toastMsg, setToastMsg] = useState(null)

  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => { save('favs', favorites) }, [favorites])
  useEffect(() => { save('downloads', downloaded) }, [downloaded])
  useEffect(() => { save('customApps', customApps) }, [customApps])

  const toast = (msg) => {
    setToastMsg(msg)
    clearTimeout(toast._t)
    toast._t = setTimeout(() => setToastMsg(null), 2600)
  }

  const allApps = useMemo(() => [...customApps, ...APPS], [customApps])

  const toggleFav = (id) => {
    setFavorites(prev => {
      const has = prev.some(a => a.id === id)
      const app = allApps.find(a => a.id === id)
      toast(has ? `Removed ${app?.name} from favorites` : `Added ${app?.name} to favorites`)
      return has ? prev.filter(a => a.id !== id) : [...prev, app].filter(Boolean)
    })
  }

  const handleDownload = (app, format) => {
    const entry = {
      key: app.id + '-' + format + '-' + Date.now(),
      id: app.id, name: app.name, package: app.package,
      format, icon: app.icon, color: app.color,
      when: new Date().toLocaleString(),
    }
    setDownloaded(prev => [entry, ...prev].slice(0, 50))
    toast(`Downloading ${app.name} (${format})…`)
    // Open official source so users get the real build; also keep local history.
    if (app.source && app.source !== '#') {
      setTimeout(() => window.open(app.source, '_blank', 'noopener'), 600)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = allApps.filter(a => {
      const okCat = category === 'all' || a.category === category
      const okLic = license === 'All licenses' || a.license === license
      const okQ = !q || [a.name, a.package, a.developer, a.tagline, a.category].join(' ').toLowerCase().includes(q)
      return okCat && okLic && okQ
    })
    switch (sort) {
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break
      case 'downloads': list = [...list].sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads)); break
      case 'name': list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break
      case 'size': list = [...list].sort((a, b) => parseFloat(a.size) - parseFloat(b.size)); break
      default: list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
    return list
  }, [allApps, query, category, license, sort])

  const featured = APPS.find(a => a.id === 'firefox') || APPS[0]

  return (
    <>
      <Header
        query={query} setQuery={setQuery}
        view={view} setView={setView}
        theme={theme} toggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        favCount={favorites.length}
      />

      {view === 'browse' && (
        <>
          <Hero
            featured={featured}
            totalApps={allApps.length}
            onOpen={setSelected}
            onBrowse={() => document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' })}
            onAnalyzer={() => setView('analyzer')}
          />

          <main className="container" id="browse">
            <div className="section-title">
              <div>
                <h2><Package size={22} /> Browse open-source apps</h2>
                <p>{filtered.length} app{filtered.length !== 1 ? 's' : ''} · verified FOSS builds · APK &amp; XAPK</p>
              </div>
            </div>

            <div className="filters">
              {CATEGORIES.map(c => (
                <button key={c.id} className={`pill ${category === c.id ? 'active' : ''}`} onClick={() => setCategory(c.id)}>
                  <span>{c.icon}</span> {c.label}
                </button>
              ))}
              <span style={{ flex: 1 }} />
              <select className="select" value={license} onChange={e => setLicense(e.target.value)} aria-label="Filter by license">
                {LICENSES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <select className="select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort apps">
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Top rated</option>
                <option value="downloads">Sort: Most downloaded</option>
                <option value="name">Sort: Name A–Z</option>
                <option value="size">Sort: Smallest size</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="empty">
                <SearchX size={40} style={{ marginBottom: 10 }} />
                <b>No apps match your filters</b>
                Try a different search, category, or license.
                <div style={{ marginTop: 14 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setCategory('all'); setLicense('All licenses') }}>Clear filters</button>
                </div>
              </div>
            ) : (
              <div className="grid">
                {filtered.map(app => (
                  <AppCard
                    key={app.id}
                    app={app}
                    onOpen={setSelected}
                    isFav={favorites.some(f => f.id === app.id)}
                    onToggleFav={toggleFav}
                  />
                ))}
              </div>
            )}

            <div className="section-title">
              <div>
                <h2><Layers size={22} /> Charts</h2>
                <p>What the community is installing right now.</p>
              </div>
            </div>
            <Charts apps={APPS} onOpen={setSelected} />
          </main>
        </>
      )}

      {view === 'analyzer' && (
        <Analyzer
          toast={toast}
          onAddToLibrary={(app) => { setCustomApps(prev => [app, ...prev]); toast('Added to library — find it under Library') }}
        />
      )}

      {view === 'library' && (
        <Library
          favorites={favorites}
          downloaded={downloaded}
          customApps={customApps}
          onOpen={setSelected}
          onToggleFav={toggleFav}
          onRemoveCustom={(id) => setCustomApps(prev => prev.filter(a => a.id !== id))}
          onClearDownloaded={() => { setDownloaded([]); toast('Download history cleared') }}
        />
      )}

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <b style={{ color: 'var(--text)' }}>OpenSource APK/XAPK</b><br />
            A demo storefront for free &amp; open-source Android apps.<br />
            All trademarks belong to their respective owners.
          </div>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><ShieldCheck size={14} /> No ads · No tracking</span>
            <a href="https://f-droid.org/" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Package size={14} /> F-Droid</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Github size={14} /> GitHub</a>
          </div>
        </div>
      </footer>

      {selected && (
        <AppDetail
          app={selected}
          onClose={() => setSelected(null)}
          isFav={favorites.some(f => f.id === selected.id)}
          onToggleFav={toggleFav}
          onDownload={handleDownload}
          toast={toast}
        />
      )}

      {toastMsg && (
        <div className="toast"><CheckCircle2 size={16} /> {toastMsg}</div>
      )}
    </>
  )
}
