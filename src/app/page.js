'use client'
import { useEffect, useState } from 'react'
import DashboardHeader      from './components/DashboardHeader'
import SentimenCharts       from './components/SentimenCharts'
import TopikChart           from './components/TopikChart'
import TimelineBahasaCharts from './components/TimelineBahasaCharts'
import TopKomentar          from './components/TopKomentar'
import DataTable            from './components/DataTable'
import Metodologi           from './components/Metodologi'

/* ── Inline styles (card sistem) ── */
const globalCardStyle = `
  .card {
    background: #fff;
    border: 1px solid var(--cream);
    border-radius: 12px;
    padding: 24px 28px;
    box-shadow: 0 1px 3px rgba(26,58,42,0.06), 0 4px 12px rgba(26,58,42,0.04);
    transition: box-shadow 0.2s ease;
  }
  .card:hover {
    box-shadow: 0 2px 6px rgba(26,58,42,0.1), 0 8px 24px rgba(26,58,42,0.06);
  }
  .card-label {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--sage);
    margin-bottom: 4px;
  }
  .card-title {
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 700;
    color: var(--forest);
    margin-bottom: 16px;
  }
  * { box-sizing: border-box; }
`

function SectionDivider({ label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16, margin: '12px 0 4px',
    }}>
      <div style={{ height: 1, flex: 1, background: 'var(--parchment)' }} />
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'var(--warm-gray)',
        padding: '2px 12px', border: '1px solid var(--parchment)', borderRadius: 20,
        whiteSpace: 'nowrap',
      }}>{label}</span>
      <div style={{ height: 1, flex: 1, background: 'var(--parchment)' }} />
    </div>
  )
}

function VideoStatsBar({ perVideo }) {
  const max = Math.max(...perVideo.map(v => v.total))
  return (
    <div className="card">
      <div className="card-label">Wajib 2 — Statistik Ringkasan</div>
      <h2 className="card-title">Distribusi per Video</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {perVideo.map(v => (
          <div key={v.name} style={{ padding: '16px', border: '1px solid var(--cream)', borderRadius: 8 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: 'var(--forest)', marginBottom: 4, lineHeight: 1.3 }}>
              {v.name}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color: 'var(--emerald)', marginBottom: 10 }}>
              {v.total.toLocaleString('id')}
            </div>
            {/* Bar */}
            <div style={{ background: 'var(--cream)', borderRadius: 4, height: 6, marginBottom: 8, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 4,
                width: `${(v.total / max) * 100}%`,
                background: 'linear-gradient(90deg, var(--emerald), var(--mint))',
                transition: 'width 0.8s ease',
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)' }}>
              <span>💬 {v.comment} komentar</span>
              <span>↩ {v.reply} reply</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{
          background: 'var(--cream)', borderRadius: 12, height: 200,
          marginBottom: 24, animation: 'pulse-soft 1.5s ease infinite',
          animationDelay: `${i * 0.2}s`,
        }} />
      ))}
    </div>
  )
}

function ErrorState({ message }) {
  return (
    <div style={{ maxWidth: 600, margin: '80px auto', padding: '40px', textAlign: 'center' }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>⚠️</div>
      <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--rust)', marginBottom: 8 }}>Gagal memuat data</h2>
      <p style={{ color: 'var(--warm-gray)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>{message}</p>
      <p style={{ color: 'var(--warm-gray)', fontSize: 13, marginTop: 12 }}>
        Pastikan file <code style={{ background: 'var(--cream)', padding: '2px 6px', borderRadius: 4 }}>data/comments_labeled.csv</code> ada di root proyek.
      </p>
    </div>
  )
}

export default function Dashboard() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    fetch('/api/data')
      .then(r => r.json())
      .then(d => { if (d.error) throw new Error(d.error); setData(d) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <style>{globalCardStyle}</style>

      {loading && <LoadingSkeleton />}
      {error   && <ErrorState message={error} />}

      {data && (
        <div style={{ minHeight: '100vh', background: 'var(--ivory)' }}>
          {/* WAJIB 1: Header */}
          <DashboardHeader meta={data.meta} />

          <main style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 64px' }}>

            {/* WAJIB 2: Statistik per video */}
            <VideoStatsBar perVideo={data.perVideo} />

            <SectionDivider label="Wajib 3 — Visualisasi Utama" />

            {/* WAJIB 4: Sentimen */}
            <SentimenCharts sentimen={data.sentimen} sentimenPerVideo={data.sentimenPerVideo} />

            <div style={{ marginTop: 24 }}>
              <TimelineBahasaCharts timeline={data.timeline} bahasa={data.bahasa} />
            </div>

            <div style={{ marginTop: 24 }}>
              <TopikChart topik={data.topik} />
            </div>

            <SectionDivider label="Wajib 4 — Analisis Sentimen" />

            <TopKomentar topPerSentimen={data.topPerSentimen} topEngagement={data.topEngagement} />

            <SectionDivider label="Wajib 6 — Tabel Data" />

            <DataTable tableData={data.tableData} />

            <SectionDivider label="Wajib 7 — Metodologi" />

            <Metodologi />

            {/* Footer */}
            <div style={{
              marginTop: 48, textAlign: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)',
              borderTop: '1px solid var(--parchment)', paddingTop: 24,
            }}>
              Dashboard Riset S3 Komunikasi Penyiaran Islam · Islana Jati Waluya · Mei 2026
              <br />
              <span style={{ color: 'var(--sage)' }}>Data: YouTube Comments · 1.334 baris · 3 video Gus Baha</span>
            </div>
          </main>
        </div>
      )}
    </>
  )
}
