'use client'

function Section({ icon, title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 8,
        fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, color: 'var(--forest)',
      }}>
        <span>{icon}</span> {title}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.75, paddingLeft: 26 }}>
        {children}
      </div>
    </div>
  )
}

function Tag({ children, color = 'var(--sage)' }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: 11,
      background: color + '22', color: color,
      border: `1px solid ${color}55`,
      padding: '2px 8px', borderRadius: 4, marginRight: 6, marginBottom: 4, display: 'inline-block',
    }}>{children}</span>
  )
}

export default function Metodologi() {
  return (
    <div className="card">
      <div className="card-label">Wajib 7 — Metodologi</div>
      <h2 className="card-title">Catatan Metodologis & Keterbatasan</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 20 }}>
        <div>
          <Section icon="🔍" title="Metode Analisis Sentimen">
            Analisis sentimen menggunakan pendekatan <strong>lexicon-based keyword matching</strong> dengan kamus kata yang dikembangkan khusus untuk konteks dakwah Islam berbahasa Indonesia dan Jawa. Setiap komentar diberi skor berdasarkan kehadiran kata-kata dalam kamus positif (bobot +2) dan negatif (bobot −2). Komentar dengan skor ≥+2 diklasifikasi Positif, ≤−2 Negatif, dan selebihnya Netral.
            <br /><br />
            <Tag>Lexicon-based</Tag>
            <Tag color="var(--gold)">Bilingual ID+JV</Tag>
            <Tag color="var(--rust)">Rule-based scoring</Tag>
          </Section>

          <Section icon="✅" title="Validasi Manual">
            Validasi dilakukan terhadap <strong>20 sampel acak</strong> yang dipilih menggunakan random seed tetap (seed=99) untuk reproducibility. Hasil validasi:
            <ul style={{ marginTop: 8, paddingLeft: 20 }}>
              <li><strong>Sentimen:</strong> 19/20 = <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>95% akurasi</span></li>
              <li><strong>Topik:</strong> 16/20 = <span style={{ color: 'var(--gold)', fontWeight: 600 }}>80% akurasi</span></li>
              <li><strong>Bahasa:</strong> 20/20 = <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>100% akurasi</span></li>
            </ul>
          </Section>
        </div>

        <div>
          <Section icon="⚠️" title="Keterbatasan Data">
            <ul style={{ paddingLeft: 20 }}>
              <li style={{ marginBottom: 6 }}>
                <strong>publishedTimeText relatif:</strong> Timestamp komentar tersedia dalam format relatif ("4 months ago"), bukan ISO datetime. Konversi dilakukan dengan anchor date 30 Mei 2026 (tanggal scraping), sehingga presisi temporal bersifat estimasi.
              </li>
              <li style={{ marginBottom: 6 }}>
                <strong>Sampel terbatas:</strong> Data hanya mencakup 3 video dari channel Gus Baha, sehingga generalisasi ke seluruh konten dakwah beliau memerlukan kehati-hatian.
              </li>
              <li style={{ marginBottom: 6 }}>
                <strong>Kategori "Lainnya" (32%):</strong> Komentar kontekstual yang bermakna sebagai respons dalam thread tidak dapat diklasifikasi secara akurat tanpa data parent comment.
              </li>
              <li>
                <strong>Keterbatasan lexicon:</strong> Model tidak menangkap sarkasme, ironi, atau variasi ejaan ekstrem yang umum di komentar YouTube.
              </li>
            </ul>
          </Section>

          <Section icon="⚖️" title="Etika Penggunaan Data">
            Data diambil dari komentar publik YouTube menggunakan Apify YouTube Comments Scraper. Username tidak dianonimkan karena merupakan identitas publik yang secara sadar dipilih pengguna. Penelitian ini mengikuti pedoman etika penelitian UIN dan tidak mencantumkan data pribadi di luar konteks komentar publik.
            <br /><br />
            <Tag color="var(--sage)">Data Publik</Tag>
            <Tag color="var(--gold)">Non-identifikasi Pribadi</Tag>
          </Section>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 20, padding: '14px 18px',
        background: 'var(--forest)', borderRadius: 8, color: 'var(--pale-mint)',
        fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: 1.7,
      }}>
        <div style={{ color: 'var(--gold)', fontWeight: 600, marginBottom: 4 }}>📌 Informasi Pipeline</div>
        <div>Scraping: Apify YouTube Comments Scraper → CSV export</div>
        <div>Labeling: Python keyword-lexicon (papaparse server-side) → comments_labeled.csv</div>
        <div>Dashboard: Next.js 14 · Recharts · Deploy via Vercel</div>
        <div style={{ marginTop: 4, color: 'rgba(184,217,196,0.6)' }}>
          Prinsip: <em>"AI mempercepat produksi; integritas ilmiah tetap milik peneliti."</em>
        </div>
      </div>
    </div>
  )
}
