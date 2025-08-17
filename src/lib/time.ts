export function isoNow() {
  return new Date().toISOString()
}

export function msUntil(iso: string, nowOffsetMs = 0) {
  const target = new Date(iso).getTime()
  const now = Date.now() + nowOffsetMs
  return Math.max(0, target - now)
}

export function formatCountdown(ms: number) {
  const s = Math.ceil(ms / 1000)
  const m = Math.floor(s / 60)
  const ss = s % 60
  return `${m}:${ss.toString().padStart(2, '0')}`
}
