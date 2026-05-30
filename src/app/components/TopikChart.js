'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const PALETTE = [
  '#2d5a3d','#4a7c5e','#7ab894','#b8d9c4',
  '#c9a84c','#e8c96a','#b85c38','#e07a52',
  '#1a3a2a','#8a7f72','#6b9e7e','#d4c9b0',
]

export default function TopikChart({ topik }) {
  const filtered = topik.filter(t => t.name !== 'Lainnya' && t.name !== 'Ekspresi Pendek')
  const lainnya  = topik.find(t => t.name === 'Lainnya')
  const short    = topik.find(t => t.name === 'Ekspresi Pendek')
  const sumLain  = (lainnya?.value || 0) + (short?.value || 0)

  const displayData = [
    ...filtered,
    ...(sumLain > 0 ? [{ name: 'Lainnya / Pendek', value: sumLain }] : []),
  ]

  return (
    <div className="card">
      <div className="card-label">Topik Percakapan</div>
      <h2 className="card-title">Distribusi Tema Komentar</h2>
      <p style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 13, color: 'var(--warm-gray)', marginBottom: 16 }}>
        Berdasarkan keyword-matching lexicon; "Lainnya" mencakup komentar kontekstual yang bergantung pada thread.
      </p>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={displayData} layout="vertical" margin={{ left: 12, right: 24, top: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
          <XAxis type="number" tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--warm-gray)' }} />
          <YAxis type="category" dataKey="name" width={175}
            tick={{ fontFamily: 'var(--font-body)', fontSize: 12, fill: 'var(--ink)' }} />
          <Tooltip
            contentStyle={{ background: 'var(--forest)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12 }}
            formatter={(v) => [`${v} komentar`, 'Jumlah']}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} label={{ position: 'right', fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--warm-gray)' }}>
            {displayData.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
