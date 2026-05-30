import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import Papa from 'papaparse'

// Konversi publishedTimeText ke bulan relatif (anchor: 30 Mei 2026)
const ANCHOR = new Date('2026-05-30')

function parseRelativeDate(text) {
  if (!text) return null
  const t = text.toLowerCase().replace('(edited)', '').trim()
  const match = t.match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/)
  if (!match) return null
  const n = parseInt(match[1])
  const unit = match[2]
  const d = new Date(ANCHOR)
  if (unit === 'second')      d.setSeconds(d.getSeconds() - n)
  else if (unit === 'minute') d.setMinutes(d.getMinutes() - n)
  else if (unit === 'hour')   d.setHours(d.getHours() - n)
  else if (unit === 'day')    d.setDate(d.getDate() - n)
  else if (unit === 'week')   d.setDate(d.getDate() - n * 7)
  else if (unit === 'month')  d.setMonth(d.getMonth() - n)
  else if (unit === 'year')   d.setFullYear(d.getFullYear() - n)
  return d
}

const VIDEO_SHORT = {
  'Ngaji Gus Baha - Istiqomahkan kirim doa untuk orang tua yang sudah meninggal, biar berkah': 'Kirim Doa Orang Tua',
  "Bar isya' amalno iki mesti sugeh dadak,buktekno | pengajian Gus Baha": 'Amalan Bar Isya',
  'Gus Baha: Tirakati Anakmu Nanti Kamu Akan Lihat Perubahannya': 'Tirakat Anak',
}

export async function GET() {
  try {
    const csvPath = path.join(process.cwd(), 'data', 'comments_labeled.csv')
    const csvText = fs.readFileSync(csvPath, 'utf-8')
    const { data: raw } = Papa.parse(csvText, { header: true, skipEmptyLines: true })

    const rows = raw.map(r => ({
      author:         r.author || '',
      comment:        r.comment || '',
      type:           r.type || 'comment',
      voteCount:      parseInt(r.voteCount) || 0,
      replyCount:     parseInt(r.replyCount) || 0,
      publishedTimeText: r.publishedTimeText || '',
      hasCreatorHeart: r.hasCreatorHeart === 'True' || r.hasCreatorHeart === 'true',
      authorIsChannelOwner: r.authorIsChannelOwner === 'True' || r.authorIsChannelOwner === 'true',
      title:          r.title || '',
      pageUrl:        r.pageUrl || '',
      sentimen:       r.sentimen || 'Netral',
      topik:          r.topik || 'Lainnya',
      bahasa:         r.bahasa || 'Indonesia',
      video_short:    VIDEO_SHORT[r.title] || r.title,
      parsedDate:     parseRelativeDate(r.publishedTimeText),
    }))

    // ── Statistik ringkasan ────────────────────────────────────────────────
    const total       = rows.length
    const totalComment = rows.filter(r => r.type === 'comment').length
    const totalReply   = rows.filter(r => r.type === 'reply').length
    const heartCount   = rows.filter(r => r.hasCreatorHeart).length
    const heartRate    = ((heartCount / total) * 100).toFixed(1)

    const videoKeys = [...new Set(rows.map(r => r.video_short))]
    const perVideo  = videoKeys.map(v => ({
      name:    v,
      total:   rows.filter(r => r.video_short === v).length,
      comment: rows.filter(r => r.video_short === v && r.type === 'comment').length,
      reply:   rows.filter(r => r.video_short === v && r.type === 'reply').length,
    }))

    // ── Sentimen ──────────────────────────────────────────────────────────
    const sentCounts = { Positif: 0, Netral: 0, Negatif: 0 }
    rows.forEach(r => { if (sentCounts[r.sentimen] !== undefined) sentCounts[r.sentimen]++ })
    const sentimen = Object.entries(sentCounts).map(([name, value]) => ({ name, value }))

    // Sentimen per video
    const sentimenPerVideo = videoKeys.map(v => {
      const vr = rows.filter(r => r.video_short === v)
      return {
        name:     v,
        Positif:  vr.filter(r => r.sentimen === 'Positif').length,
        Netral:   vr.filter(r => r.sentimen === 'Netral').length,
        Negatif:  vr.filter(r => r.sentimen === 'Negatif').length,
      }
    })

    // Top komentar per sentimen
    const topPerSentimen = {}
    for (const s of ['Positif', 'Netral', 'Negatif']) {
      topPerSentimen[s] = rows
        .filter(r => r.sentimen === s && r.comment.length > 30)
        .sort((a, b) => b.voteCount - a.voteCount)
        .slice(0, 3)
        .map(r => ({ comment: r.comment, voteCount: r.voteCount, video: r.video_short }))
    }

    // ── Topik ─────────────────────────────────────────────────────────────
    const topikMap = {}
    rows.forEach(r => { topikMap[r.topik] = (topikMap[r.topik] || 0) + 1 })
    const topik = Object.entries(topikMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)

    // ── Bahasa ─────────────────────────────────────────────────────────────
    const bahasaMap = {}
    rows.forEach(r => { bahasaMap[r.bahasa] = (bahasaMap[r.bahasa] || 0) + 1 })
    const bahasa = Object.entries(bahasaMap).map(([name, value]) => ({ name, value }))

    // ── Timeline per bulan ────────────────────────────────────────────────
    const monthMap = {}
    rows.forEach(r => {
      if (r.parsedDate) {
        const key = `${r.parsedDate.getFullYear()}-${String(r.parsedDate.getMonth() + 1).padStart(2, '0')}`
        if (!monthMap[key]) monthMap[key] = { total: 0, Positif: 0, Netral: 0, Negatif: 0 }
        monthMap[key].total++
        monthMap[key][r.sentimen]++
      }
    })
    const timeline = Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, v]) => {
        const [yr, mo] = month.split('-')
        const label = new Date(parseInt(yr), parseInt(mo) - 1, 1)
          .toLocaleDateString('id-ID', { month: 'short', year: '2-digit' })
        return { month, label, ...v }
      })

    // ── Engagement ────────────────────────────────────────────────────────
    const topEngagement = rows
      .filter(r => r.voteCount > 0)
      .sort((a, b) => b.voteCount - a.voteCount)
      .slice(0, 5)
      .map(r => ({
        comment:   r.comment.slice(0, 200),
        voteCount: r.voteCount,
        video:     r.video_short,
        sentimen:  r.sentimen,
        topik:     r.topik,
      }))

    // ── Tabel data (untuk filter) ─────────────────────────────────────────
    const tableData = rows.map(r => ({
      author:     r.author,
      comment:    r.comment,
      type:       r.type,
      voteCount:  r.voteCount,
      replyCount: r.replyCount,
      hasCreatorHeart: r.hasCreatorHeart,
      video:      r.video_short,
      sentimen:   r.sentimen,
      topik:      r.topik,
      bahasa:     r.bahasa,
      publishedTimeText: r.publishedTimeText,
    }))

    return NextResponse.json({
      meta: {
        total,
        totalComment,
        totalReply,
        heartCount,
        heartRate,
        videoCount: videoKeys.length,
        anchorDate: '30 Mei 2026',
        namaFile: 'comments_labeled.csv',
      },
      perVideo,
      sentimen,
      sentimenPerVideo,
      topPerSentimen,
      topik,
      bahasa,
      timeline,
      topEngagement,
      tableData,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
