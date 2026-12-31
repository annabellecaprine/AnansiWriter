import { db } from '../db/database'

/* Metrics summary receipt (Phase 9): boilerplate envelope, receipts only.
   Dashboard Metrics reads this; no manuscript bodies leave Writer. */
export async function publishMetricsSummary(): Promise<void> {
  try {
    const [novels, chapters, scenes] = await Promise.all([
      db.novels.toArray(), db.chapters.toArray(), db.scenes.toArray(),
    ])
    const words = scenes.reduce((sum, s: any) => sum + (s.wordCount || 0), 0)
    const empty = novels.filter((n: any) => !chapters.some((c: any) => c.novelId === n.id))
    localStorage.setItem('anansi-metrics-summary-writer', JSON.stringify({
      tool: 'writer', generatedAt: new Date().toISOString(), sourceVersion: 'writer-db',
      counts: { novels: novels.length, chapters: chapters.length, scenes: scenes.length, words },
      gaps: empty.slice(0, 100).map((n: any) => ({ kind: 'no-chapters-yet', name: n.title || n.name || n.id })),
      attachments: [], health: {},
    }))
  } catch { /* summary is best-effort, never blocks writing */ }
}
