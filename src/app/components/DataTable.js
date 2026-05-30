'use client'
import { useState, useMemo } from 'react'

const SENT_COLOR = { Positif: '#4a7c5e', Netral: '#b8860b', Negatif: '#b85c38' }

export default function DataTable({ tableData }) {
  const [search,      setSearch]      = useState('')
  const [filterVideo, setFilterVideo] = useState('Semua')
  const [filterSent,  setFilterSent]  = useState('Semua')
  const [filterHeart, setFilterHeart] = useState('Semua')
  const [filterBahasa,setFilterBahasa]= useState('Semua')
  const [minLikes,    setMinLikes]    = useState(0)
  const [page,        setPage]        = useState(1)
  const PER_PAGE = 20

  const videos  = ['Semua', ...new Set(tableData.map(r => r.video))]
  const senList = ['Semua', 'Positif', 'Netral', 'Negatif']
  const bahList = ['Semua', 'Indonesia', 'Campuran', 'Jawa']

  const filtered = useMemo(() => {
    return tableData.filter(r => {
      if (filterVideo !== 'Semua' && r.video !== filterVideo) return false
      if (filterSent  !== 'Semua' && r.sentimen !== filterSent) return false
      if (filterHeart === 'Ya'    && !r.hasCreatorHeart) return false
      if (filterHeart === 'Tidak' && r.hasCreatorHeart) return false
      if (filterBahasa !== 'Semua' && r.bahasa !== filterBahasa) return false
      if (r.voteCount < minLikes) return false
      if (search && !r.comment.toLowerCase().includes(search.toLowerCase()) &&
          !r.author.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [tableData, filterVideo, filterSent, filterHeart, filterBahasa, minLikes, search])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const resetPage = () => setPage(1)

  const selectStyle = {
    fontFamily: 'var(--font-mono)', fontSize: 12,
    border: '1px solid var(--parchment)', borderRadius: 6,
    padding: '6px 10px', background: '#fff', color: 'var(--ink)',
    cursor: 'pointer', outline: 'none',
  }

  return (
    <div className="card">
      <div className="card-label">Wajib 6 — Tabel Interaktif</div>
      <h2 className="card-title">Data Komentar Lengkap</h2>

      {/* Filters */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16,
        padding: '14px 16px', background: 'var(--cream)', borderRadius: 8,
        alignItems: 'center',
      }}>
        <input
          type="text" placeholder="Cari komentar atau username…"
          value={search} onChange={e => { setSearch(e.target.value); resetPage() }}
          style={{
            ...selectStyle, flex: '1 1 200px', minWidth: 180,
            padding: '6px 12px',
          }}
        />
        <select value={filterVideo} onChange={e => { setFilterVideo(e.target.value); resetPage() }} style={selectStyle}>
          {videos.map(v => <option key={v}>{v}</option>)}
        </select>
        <select value={filterSent} onChange={e => { setFilterSent(e.target.value); resetPage() }} style={selectStyle}>
          {senList.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filterBahasa} onChange={e => { setFilterBahasa(e.target.value); resetPage() }} style={selectStyle}>
          {bahList.map(b => <option key={b}>{b}</option>)}
        </select>
        <select value={filterHeart} onChange={e => { setFilterHeart(e.target.value); resetPage() }} style={selectStyle}>
          <option value="Semua">Heart: Semua</option>
          <option value="Ya">Heart: Ya ❤</option>
          <option value="Tidak">Heart: Tidak</option>
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)' }}>Min likes:</label>
          <input type="number" min={0} max={500} value={minLikes}
            onChange={e => { setMinLikes(parseInt(e.target.value) || 0); resetPage() }}
            style={{ ...selectStyle, width: 64 }}
          />
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)', marginLeft: 'auto' }}>
          {filtered.length} dari {tableData.length} data
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--forest)', color: 'var(--ivory)' }}>
              {['Username', 'Komentar', 'Likes', 'Video', 'Sentimen', 'Topik', 'Bahasa', 'Heart'].map(h => (
                <th key={h} style={{
                  padding: '10px 12px', textAlign: 'left',
                  fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 11,
                  letterSpacing: '0.05em', whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((r, i) => (
              <tr key={i} style={{
                background: i % 2 === 0 ? '#fff' : 'var(--ivory)',
                transition: 'background 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,124,94,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? '#fff' : 'var(--ivory)'}
              >
                <td style={{ padding: '9px 12px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--warm-gray)', whiteSpace: 'nowrap' }}>
                  {r.author.replace('@', '').slice(0, 18)}
                </td>
                <td style={{ padding: '9px 12px', maxWidth: 320 }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.5 }}>
                    {r.comment}
                  </div>
                </td>
                <td style={{ padding: '9px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, textAlign: 'center', color: r.voteCount > 0 ? 'var(--gold)' : 'var(--warm-gray)', fontWeight: r.voteCount > 0 ? 600 : 400 }}>
                  {r.voteCount > 0 ? `❤ ${r.voteCount}` : '—'}
                </td>
                <td style={{ padding: '9px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--warm-gray)', whiteSpace: 'nowrap' }}>
                  {r.video}
                </td>
                <td style={{ padding: '9px 12px' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600,
                    color: '#fff', background: SENT_COLOR[r.sentimen] || 'var(--warm-gray)',
                    padding: '2px 8px', borderRadius: 3, whiteSpace: 'nowrap',
                  }}>{r.sentimen}</span>
                </td>
                <td style={{ padding: '9px 12px', fontSize: 12, color: 'var(--warm-gray)', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.topik}
                </td>
                <td style={{ padding: '9px 12px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sage)' }}>
                  {r.bahasa}
                </td>
                <td style={{ padding: '9px 12px', textAlign: 'center', fontSize: 14 }}>
                  {r.hasCreatorHeart ? '❤' : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 16 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            style={{ ...selectStyle, opacity: page === 1 ? 0.4 : 1 }}>← Prev</button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--warm-gray)' }}>
            {page} / {totalPages}
          </span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            style={{ ...selectStyle, opacity: page === totalPages ? 0.4 : 1 }}>Next →</button>
        </div>
      )}
    </div>
  )
}
