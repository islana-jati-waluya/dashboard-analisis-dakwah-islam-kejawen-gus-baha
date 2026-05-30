'use client'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'

const SENT_COLORS = { Positif: '#4a7c5e', Netral: '#c9a84c', Negatif: '#b85c38' }
const LANG_COLORS  = { Indonesia: '#2d5a3d', Campuran: '#c9a84c', Jawa: '#7ab894' }

export default function TimelineBahasaCharts({ timeline, bahasa }) {
  const total = bahasa.reduce((s, d) => s + d.value, 0)
  const bahasaWithPct = bahasa.map(d => ({ ...d, pct: ((d.value / total) * 100).toFixed(1) }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
      {/* Timeline */}
      <div className="card">
        <div className="card-label">Tren Waktu</div>
        <h2 className="card-title">Volume Komentar per Bulan</h2>
        <p style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 13, color: 'var(--warm-gray)', marginBottom: 16 }}>
          Dihitung dari publishedTimeText relatif dengan anchor 30 Mei 2026
        </p>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={timeline} margin={{ left: 0, right: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis dataKey="label" tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: 'var(--warm-gray)' }} />
            <YAxis tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: 'var(--warm-gray)' }} />
            <Tooltip
              contentStyle={{ background: 'var(--forest)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontFamily: 'var(--font-body)', fontSize: 13 }} />
            <Line type="monotone" dataKey="total"   stroke="var(--parchment)" strokeWidth={2.5} dot={false} name="Total" />
            <Line type="monotone" dataKey="Positif" stroke={SENT_COLORS.Positif} strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="Netral"  stroke={SENT_COLORS.Netral}  strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="Negatif" stroke={SENT_COLORS.Negatif} strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bahasa */}
      <div className="card">
        <div className="card-label">Distribusi Bahasa</div>
        <h2 className="card-title">Indonesia · Campuran · Jawa</h2>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={bahasaWithPct} cx="50%" cy="50%" outerRadius={80}
              dataKey="value" labelLine={false}
              label={({ name, pct }) => `${name} ${pct}%`}>
              {bahasaWithPct.map(d => (
                <Cell key={d.name} fill={LANG_COLORS[d.name] || '#8a7f72'} stroke="var(--ivory)" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: 'var(--forest)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12 }}
              formatter={(v, name, props) => [`${v} (${props.payload.pct}%)`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {bahasaWithPct.map(d => (
            <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: LANG_COLORS[d.name] || '#8a7f72' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14 }}>{d.name}</span>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--warm-gray)' }}>
                {d.value} <span style={{ fontWeight: 600 }}>({d.pct}%)</span>
              </span>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 16, padding: '10px 14px',
          background: 'rgba(74,124,94,0.08)', borderLeft: '3px solid var(--sage)', borderRadius: '0 6px 6px 0',
          fontSize: 12, color: 'var(--warm-gray)', fontStyle: 'italic',
        }}>
          "Campuran" = komentar berisi 1–2 kata Jawa dalam teks berbahasa Indonesia
        </div>
      </div>
    </div>
  )
}
