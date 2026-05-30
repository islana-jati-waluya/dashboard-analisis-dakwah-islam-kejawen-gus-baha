import './globals.css'

export const metadata = {
  title: 'Analisis Komentar Dakwah Islam Kejawen – Gus Baha',
  description: 'Dashboard analitik komentar YouTube Gus Baha | S3 Komunikasi Penyiaran Islam UIN',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
