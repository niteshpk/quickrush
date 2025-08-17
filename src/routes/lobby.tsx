import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { msUntil, formatCountdown } from '@/lib/time'

export function Lobby() {
  const nav = useNavigate()
  const { data: show } = useQuery({ queryKey: ['nextShow'], queryFn: api.nextShow })
  const [msLeft, setMsLeft] = React.useState(0)

  React.useEffect(() => {
    let raf = 0
    const tick = () => {
      if (show) setMsLeft(msUntil(show.startAt))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [show])

  if (!show) return <div>Loading next show…</div>

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-5">
        <h2 className="text-2xl font-semibold">{show.title}</h2>
        <p className="mt-1 text-white/80">Starts in: <span className="font-mono">{formatCountdown(msLeft)}</span></p>
        <p className="mt-1 text-white/60">Total Questions: {show.totalQuestions} • Prize Pool: ₹{(show.prizePool/100).toFixed(2)}</p>
        <div className="mt-4">
          <button
            onClick={() => nav({ to: `/show/${show.id}/live` })}
            className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand/90"
          >
            Join Waiting Room
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-5">
        <h3 className="font-semibold">Upcoming Shows</h3>
        <ul className="mt-3 list-disc pl-5 text-white/70">
          <li>{new Date(show.startAt).toLocaleString()} — {show.title}</li>
        </ul>
      </div>
    </div>
  )
}
