'use client'

const SENT_CONFIG = {
  Positif: { bg: 'rgba(74,124,94,0.08)',  border: '#4a7c5e', badge: '#4a7c5e', label: '✦ Positif' },
  Netral:  { bg: 'rgba(201,168,76,0.08)', border: '#c9a84c', badge: '#c9a84c', label: '◈ Netral'  },
  Negatif: { bg: 'rgba(184,92,56,0.08)',  border: '#b85c38', badge: '#b85c38', label: '◉ Negatif' },
}

function CommentCard({ comment, voteCount, video, sentimen }) {
  const cfg = SENT_CONFIG[sentimen] || SENT_CONFIG.Netral
  return (
    <div style={{
      background: cfg.bg,
      border: `1px solid ${cfg.border}40`,
      borderLeft: `3px solid ${cfg.border}`,
      borderRadius: '0 8px 8px 0',
      padding: '14px 16px',
      marginBottom: 10,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 10,
          background: cfg.badge, color: '#fff',
          padding: '2px 8px', borderRadius: 3,
        }}>{cfg.label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)', whiteSpace: 'nowrap' }}>
          ❤ {voteCount}
        </span>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink)', marginBottom: 8 }}>
        "{comment}"
      </p>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--warm-gray)' }}>
        📹 {video}
      </div>
    </div>
  )
}

export default function TopKomentar({ topPerSentimen, topEngagement }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {/* Top per sentimen */}
      <div className="card">
        <div className="card-label">Contoh Komentar</div>
        <h2 className="card-title">Top per Kategori Sentimen</h2>
        <p style={{ fontSize: 13, color: 'var(--warm-gray)', fontStyle: 'italic', marginBottom: 16 }}>
          Komentar dengan likes tertinggi di setiap kategori
        </p>
        {['Positif', 'Netral', 'Negatif'].map(s => (
          <div key={s}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 6, marginTop: s !== 'Positif' ? 16 : 0,
            }}>
              ── {s}
            </div>
            {topPerSentimen[s]?.map((c, i) => (
              <CommentCard key={i} {...c} sentimen={s} />
            ))}
          </div>
        ))}
      </div>

      {/* Top engagement overall */}
      <div className="card">
        <div className="card-label">Engagement Tertinggi</div>
        <h2 className="card-title">5 Komentar Paling Disukai</h2>
        <p style={{ fontSize: 13, color: 'var(--warm-gray)', fontStyle: 'italic', marginBottom: 16 }}>
          Diurutkan berdasarkan voteCount (likes)
        </p>
        {topEngagement.map((c, i) => (
          <div key={i} style={{
            border: '1px solid var(--cream)',
            borderRadius: 8, padding: '16px',
            marginBottom: 12, background: '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, color: '#fff',
                background: 'var(--forest)', padding: '2px 10px', borderRadius: 3,
              }}>#{i + 1}</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  background: SENT_CONFIG[c.sentimen]?.badge || 'var(--sage)', color: '#fff',
                  padding: '2px 8px', borderRadius: 3,
                }}>{c.sentimen}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', fontWeight: 600 }}>
                  ❤ {c.voteCount}
                </span>
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink)', marginBottom: 8 }}>
              {c.comment.length > 180 ? c.comment.slice(0, 180) + '…' : c.comment}
            </p>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--warm-gray)' }}>
              📹 {c.video} · 🏷 {c.topik}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
