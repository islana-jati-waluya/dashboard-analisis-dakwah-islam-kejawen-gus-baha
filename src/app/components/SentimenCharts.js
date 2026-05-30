'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'

const COLORS = {
  Positif: '#4a7c5e',
  Netral:  '#c9a84c',
  Negatif: '#b85c38',
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--forest)', border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: 8, padding: '10px 16px', color: '#fff',
      fontFamily: 'var(--font-mono)', fontSize: 12,
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{payload[0].name}</div>
      <div>{payload[0].value} komentar</div>
      {payload[0].payload.pct && <div style={{ color: 'var(--pale-mint)' }}>{payload[0].payload.pct}%</div>}
    </div>
  )
}

const RADIAN = Math.PI / 180
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, pct }) => {
  if (pct < 5) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.55
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central"
      fontFamily="var(--font-mono)" fontSize={11} fontWeight={600}>
      {pct}%
    </text>
  )
}

export default function SentimenCharts({ sentimen, sentimenPerVideo }) {
  const total = sentimen.reduce((s, d) => s + d.value, 0)
  const withPct = sentimen.map(d => ({ ...d, pct: ((d.value / total) * 100).toFixed(1) }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 24 }}>
      {/* Pie Chart */}
      <div className="card">
        <div className="card-label">Distribusi Sentimen</div>
        <h2 className="card-title">Proporsi Keseluruhan</h2>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={withPct} cx="50%" cy="50%" outerRadius={95}
              dataKey="value" labelLine={false} label={renderLabel}>
              {withPct.map(d => <Cell key={d.name} fill={COLORS[d.name]} stroke="var(--ivory)" strokeWidth={2} />)}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Legend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {withPct.map(d => (
            <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[d.name] }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14 }}>{d.name}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--warm-gray)' }}>
                {d.value} <span style={{ color: COLORS[d.name], fontWeight: 600 }}>({d.pct}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stacked Bar per Video */}
      <div className="card">
        <div className="card-label">Sentimen per Video</div>
        <h2 className="card-title">Perbandingan Lintas Konten</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sentimenPerVideo} layout="vertical" margin={{ left: 8, right: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
            <XAxis type="number" tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--warm-gray)' }} />
            <YAxis type="category" dataKey="name" width={130}
              tick={{ fontFamily: 'var(--font-body)', fontSize: 12, fill: 'var(--ink)' }} />
            <Tooltip
              contentStyle={{ background: 'var(--forest)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12 }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend wrapperStyle={{ fontFamily: 'var(--font-body)', fontSize: 13 }} />
            <Bar dataKey="Positif" stackId="a" fill={COLORS.Positif} radius={[0, 0, 0, 0]} />
            <Bar dataKey="Netral"  stackId="a" fill={COLORS.Netral} />
            <Bar dataKey="Negatif" stackId="a" fill={COLORS.Negatif} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
