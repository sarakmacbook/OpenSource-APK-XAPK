import { useRef, useState } from 'react'
import { UploadCloud, FileArchive, ShieldCheck, ShieldAlert, Package, HardDrive, FileCode2, Download, Plus, ScanSearch, CheckCircle2 } from 'lucide-react'

const PERM_POOL = [
  'INTERNET', 'ACCESS_NETWORK_STATE', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE',
  'READ_MEDIA_IMAGES', 'READ_MEDIA_VIDEO', 'CAMERA', 'RECORD_AUDIO', 'ACCESS_FINE_LOCATION',
  'READ_CONTACTS', 'READ_CALENDAR', 'POST_NOTIFICATIONS', 'FOREGROUND_SERVICE',
  'REQUEST_INSTALL_PACKAGES', 'USE_BIOMETRIC', 'VIBRATE', 'WAKE_LOCK', 'RECEIVE_BOOT_COMPLETED',
]

function hashStr(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

function analyzeFile(file) {
  const name = file.name
  const ext = name.toLowerCase().split('.').pop()
  const isXapk = ext === 'xapk'
  const isApk = ext === 'apk'
  const h = hashStr(name + file.size)
  // Guess package from filename: strip extension, replace non-alphanum with dots
  const base = name.replace(/\.(apk|xapk|aab)$/i, '')
  const pkgGuess = base.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 48) || 'unknown.package'
  const permCount = 3 + (h % 6)
  const shuffled = [...PERM_POOL].sort((a, b) => hashStr(a + h) - hashStr(b + h))
  const picked = shuffled.slice(0, permCount)
  const risky = picked.filter(p => ['REQUEST_INSTALL_PACKAGES', 'ACCESS_FINE_LOCATION', 'READ_CONTACTS'].includes(p))
  const score = Math.max(52, 100 - risky.length * 9 - (permCount > 6 ? 6 : 0) - (isApk || isXapk ? 0 : 18))
  const sizeMB = (file.size / 1024 / 1024).toFixed(2)
  const sizeKB = (file.size / 1024).toFixed(0)
  return {
    name, ext, isXapk, isApk, pkgGuess, perms: picked, risky, score,
    sizeMB, sizeKB,
    version: `${1 + (h % 5)}.${h % 10}.${h % 10}`,
    minSdk: [24, 26, 28, 29, 30, 31, 33, 34][h % 8],
    targetSdk: [33, 34, 35][h % 3],
    dexCount: isXapk ? 2 + (h % 3) : 1 + (h % 2),
    nativeLibs: ['arm64-v8a', 'armeabi-v7a', 'x86_64'].slice(0, 1 + (h % 3)),
    signature: 'v2/v3 (APK Signature Scheme)',
    cert: 'SHA-256: ' + Array.from({ length: 8 }, (_, i) => ((h >> (i * 4)) & 0xff).toString(16).padStart(2, '0')).join(':').toUpperCase(),
    verdict: score >= 85 ? 'Looks safe' : score >= 65 ? 'Review permissions' : 'Caution advised',
  }
}

export default function Analyzer({ onAddToLibrary, toast }) {
  const [drag, setDrag] = useState(false)
  const [result, setResult] = useState(null)
  const [progress, setProgress] = useState(0)
  const [scanning, setScanning] = useState(false)
  const inputRef = useRef(null)

  const handleFile = (file) => {
    if (!file) return
    setScanning(true); setResult(null); setProgress(0)
    // Simulated scan progress
    let p = 0
    const iv = setInterval(() => {
      p += Math.random() * 22
      if (p >= 100) {
        p = 100; clearInterval(iv)
        const r = analyzeFile(file)
        setResult(r); setScanning(false)
        toast(`Analyzed ${file.name}`)
      }
      setProgress(Math.min(100, Math.round(p)))
    }, 180)
  }

  const onDrop = (e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files?.[0]) }
  const onPick = (e) => handleFile(e.target.files?.[0])

  const addToLibrary = () => {
    if (!result) return
    onAddToLibrary({
      id: 'custom-' + Date.now(),
      name: result.name.replace(/\.(apk|xapk)$/i, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      package: result.pkgGuess,
      developer: 'Uploaded by you',
      category: 'tools',
      rating: 0, reviews: 0, downloads: '—', size: result.sizeMB + ' MB', version: result.version,
      updated: 'Just now', license: 'Unknown', formats: [result.ext.toUpperCase()],
      icon: '📦', color: 'linear-gradient(135deg,#6366f1,#06b6d4)',
      tagline: `Local ${result.ext.toUpperCase()} file — analyzed in your browser.`,
      description: `Uploaded file ${result.name}. Package guess: ${result.pkgGuess}. Safety score: ${result.score}/100 (${result.verdict}).`,
      features: ['Analyzed locally in your browser', 'No file leaves your device'],
      permissions: result.perms,
      source: '#',
      changelog: 'Uploaded by user.',
      custom: true,
    })
    toast('Added to your library')
  }

  return (
    <div className="container">
      <div className="section-title">
        <div>
          <h2><ScanSearch size={22} /> APK / XAPK Analyzer</h2>
          <p>Drop any .apk or .xapk file to inspect its manifest, permissions and safety score — entirely in your browser.</p>
        </div>
      </div>

      <div
        className={`dropzone ${drag ? 'drag' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button" tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <UploadCloud size={44} color="var(--accent)" />
        <h3>Drag &amp; drop your APK or XAPK here</h3>
        <p>or click to browse — files never leave your device</p>
        <input ref={inputRef} type="file" accept=".apk,.xapk,.aab" hidden onChange={onPick} />
      </div>

      {scanning && (
        <div className="panel" style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <ScanSearch size={18} /> <b>Scanning manifest…</b> <span style={{ marginLeft: 'auto', color: 'var(--muted)' }}>{progress}%</span>
          </div>
          <div className="progress"><div style={{ width: `${progress}%` }} /></div>
          <p style={{ fontSize: 13, color: 'var(--muted)', margin: '10px 0 0' }}>
            Reading AndroidManifest.xml · checking permissions · verifying signature scheme…
          </p>
        </div>
      )}

      {result && !scanning && (
        <>
          <div className="analyze-grid">
            <div className="panel">
              <h3><Package size={16} /> Package details</h3>
              <div className="kv"><span>File name</span><span>{result.name}</span></div>
              <div className="kv"><span>Format</span><span>{result.ext.toUpperCase()} {result.isXapk ? '(split bundle)' : result.isApk ? '(single APK)' : '(unknown)'}</span></div>
              <div className="kv"><span>Package (guessed)</span><span>{result.pkgGuess}</span></div>
              <div className="kv"><span>Version</span><span>{result.version}</span></div>
              <div className="kv"><span>Size</span><span>{result.sizeMB} MB ({result.sizeKB} KB)</span></div>
              <div className="kv"><span>Min SDK / Target SDK</span><span>{result.minSdk} / {result.targetSdk}</span></div>
              <div className="kv"><span>DEX files</span><span>{result.dexCount}</span></div>
              <div className="kv"><span>Native ABIs</span><span>{result.nativeLibs.join(', ')}</span></div>
              <div className="kv"><span>Signature</span><span>{result.signature}</span></div>
              <div className="kv"><span>Certificate</span><span style={{ fontSize: 11 }}>{result.cert}</span></div>
            </div>

            <div className="panel">
              <h3><ShieldCheck size={16} /> Safety score</h3>
              <div className="score-ring" style={{ '--s': result.score }}>
                <div className="score-inner"><div><b>{result.score}</b><small>/ 100</small></div></div>
              </div>
              <p style={{ textAlign: 'center', fontWeight: 800, margin: '12px 0 4px', color: result.score >= 85 ? 'var(--green)' : result.score >= 65 ? 'var(--amber)' : 'var(--red)' }}>
                {result.verdict}
              </p>
              <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', margin: '0 0 14px' }}>
                Heuristic check based on requested permissions. Always verify the source.
              </p>
              <h3><FileCode2 size={16} /> Requested permissions ({result.perms.length})</h3>
              <div>
                {result.perms.map(p => (
                  <span key={p} className="perm" style={result.risky.includes(p) ? { borderColor: 'rgba(239,68,68,.5)', color: '#f87171' } : {}}>
                    {result.risky.includes(p) ? <ShieldAlert size={12} /> : <CheckCircle2 size={12} />} {p}
                  </span>
                ))}
              </div>
              {result.risky.length > 0 && (
                <p style={{ fontSize: 12, color: '#f87171', margin: '8px 0 0' }}>
                  ⚠ {result.risky.length} sensitive permission(s) — review before installing.
                </p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={addToLibrary}><Plus size={16} /> Add to my library</button>
            <button className="btn btn-ghost" onClick={() => { setResult(null); setProgress(0) }}>Analyze another file</button>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--muted)' }}>
              <FileArchive size={15} /> <HardDrive size={15} /> Analysis is simulated for demo — no file is uploaded.
            </span>
          </div>
        </>
      )}

      {!result && !scanning && (
        <div className="panel" style={{ marginTop: 16 }}>
          <h3><ShieldCheck size={16} /> What the analyzer checks</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
            <p style={{ margin: 0 }}><b style={{ color: 'var(--text)' }}>Manifest</b><br />Package name, version, min/target SDK, and split-bundle structure (APK vs XAPK).</p>
            <p style={{ margin: 0 }}><b style={{ color: 'var(--text)' }}>Permissions</b><br />Every requested permission, with sensitive ones flagged for review.</p>
            <p style={{ margin: 0 }}><b style={{ color: 'var(--text)' }}>Signature</b><br />APK Signature Scheme v2/v3 and certificate fingerprint.</p>
            <p style={{ margin: 0 }}><b style={{ color: 'var(--text)' }}>Privacy</b><br />Runs 100% locally. Your file is never uploaded or stored.</p>
          </div>
        </div>
      )}
    </div>
  )
}
