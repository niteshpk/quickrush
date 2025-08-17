import * as React from 'react'
import { msUntil } from '@/lib/time'

type Props = { closesAt: string; nowOffsetMs?: number }

export function TimerRing({ closesAt, nowOffsetMs = 0 }: Props) {
  const [msLeft, setMsLeft] = React.useState(() => msUntil(closesAt, nowOffsetMs))

  React.useEffect(() => {
    let raf = 0
    const tick = () => {
      setMsLeft(msUntil(closesAt, nowOffsetMs))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [closesAt, nowOffsetMs])

  const pct = Math.max(0, Math.min(1, msLeft / 10000))
  const r = 36
  const C = 2 * Math.PI * r
  const dash = C * pct

  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="block">
      <circle cx="44" cy="44" r={r} className="stroke-white/10 fill-none" strokeWidth="8" />
      <circle
        cx="44" cy="44" r={r}
        className="stroke-brand fill-none -rotate-90 origin-center transition-[stroke-dashoffset]"
        strokeDasharray={`${dash} ${C}`}
        strokeWidth="8"
      />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="fill-white text-sm font-semibold">
        {Math.ceil(msLeft / 1000)}s
      </text>
    </svg>
  )
}
