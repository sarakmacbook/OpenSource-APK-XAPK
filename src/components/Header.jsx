import { Search, Sun, Moon, Github, Library, Upload, LayoutGrid, Heart } from 'lucide-react'

export default function Header({ query, setQuery, view, setView, theme, toggleTheme, favCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="logo" href="#" onClick={(e) => { e.preventDefault(); setView('browse') }}>
          <span className="logo-mark">A</span>
          <span>OpenSource<small>APK · XAPK STORE</small></span>
        </a>

        <label className="searchbar">
          <Search size={17} color="var(--muted)" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); if (view !== 'browse') setView('browse') }}
            placeholder="Search apps, packages, developers…"
            aria-label="Search apps"
          />
          {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontWeight: 800 }}>✕</button>}
        </label>

        <nav className="nav">
          <button className={view === 'browse' ? 'active' : ''} onClick={() => setView('browse')}>
            <LayoutGrid size={16} style={{ verticalAlign: -3, marginRight: 6 }} /><span>Browse</span>
          </button>
          <button className={view === 'analyzer' ? 'active' : ''} onClick={() => setView('analyzer')}>
            <Upload size={16} style={{ verticalAlign: -3, marginRight: 6 }} /><span>Analyzer</span>
          </button>
          <button className={view === 'library' ? 'active' : ''} onClick={() => setView('library')} style={{ position: 'relative' }}>
            <Library size={16} style={{ verticalAlign: -3, marginRight: 6 }} /><span>Library</span>
            {favCount > 0 && <span className="badge-count">{favCount}</span>}
          </button>
          <a className="icon-btn" href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <Github size={18} />
          </a>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>
    </header>
  )
}
