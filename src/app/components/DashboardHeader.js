'use client'

export default function DashboardHeader({ meta }) {
  return (
    <header style={{
      background: 'var(--forest)',
      color: 'var(--ivory)',
      padding: '0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(74,124,94,0.3) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(201,168,76,0.15) 0%, transparent 40%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0,
        width: '40%',
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 10px,
          rgba(255,255,255,0.02) 10px,
          rgba(255,255,255,0.02) 11px
        )`,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '48px 32px 40px' }}>
        {/* Top label */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(201,168,76,0.15)',
          border: '1px solid rgba(201,168,76,0.4)',
          borderRadius: 4, padding: '4px 14px', marginBottom: 20,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', display: 'inline-block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold-light)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Dashboard Riset · S3 Komunikasi Penyiaran Islam
          </span>
        </div>

        {/* Main title */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(26px, 4vw, 46px)',
          fontWeight: 900,
          lineHeight: 1.15,
          marginBottom: 8,
          color: '#fff',
        }}>
          Analisis Komentar Dakwah
          <br />
          <span style={{ color: 'var(--pale-mint)' }}>Islam Kejawen</span>
          <span style={{ color: 'var(--gold)' }}> — Gus Baha</span>
        </h1>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          color: 'rgba(245,240,232,0.65)',
          fontSize: 15,
          marginBottom: 36,
          maxWidth: 560,
        }}>
          Analisis sentimen, topik, dan pola partisipasi digital komunitas pengikut Gus Baha di YouTube
        </p>

        {/* Meta stats row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 12,
        }}>
          {[
            { label: 'Total Komentar', value: meta.total.toLocaleString('id') },
            { label: 'Video Dianalisis', value: meta.videoCount },
            { label: 'Creator Heart Rate', value: `${meta.heartRate}%` },
            { label: 'Top-level Comment', value: meta.totalComment.toLocaleString('id') },
            { label: 'Reply', value: meta.totalReply.toLocaleString('id') },
            { label: 'Anchor Date', value: meta.anchorDate },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 8,
              padding: '12px 20px',
              minWidth: 130,
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#fff' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Researcher credit */}
        <div style={{
          marginTop: 28,
          paddingTop: 20,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Peneliti</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: 'var(--pale-mint)' }}>Islana Jati Waluya</div>
          </div>
          <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.15)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Periode</div>
            <div style={{ fontSize: 14, color: 'rgba(245,240,232,0.7)' }}>Oktober 2024 – Mei 2026</div>
          </div>
          <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.15)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Sumber</div>
            <div style={{ fontSize: 14, color: 'rgba(245,240,232,0.7)' }}>YouTube · 3 Video Gus Baha</div>
          </div>
        </div>
      </div>
    </header>
  )
}
