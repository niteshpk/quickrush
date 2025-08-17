import * as React from 'react'
import { useParams } from '@tanstack/react-router'
import { useShowStore } from '@/stores/showStore'
import { QuestionCard } from '@/components/question-card'

export function Live() {
  const { showId } = useParams({ from: '/show/$showId/live' })
  const st = useShowStore(s => s.showState)
  const offset = useShowStore(s => s.timeOffsetMs)
  const submit = useShowStore(s => s.submitAnswer)
  const answers = useShowStore(s => s.answers)

  if (!st?.currentQuestion) {
    return (
      <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-6">
        <p>Waiting for the show to start…</p>
        <p className="text-sm text-white/60">You will see the first question here.</p>
      </div>
    )
  }

  const q = st.currentQuestion
  const selected = answers[q.id]?.optionId
  const locked = Date.now() + offset >= new Date(q.closesAt).getTime()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-white/70">
        <div>Players Alive: <span className="font-mono">{st.aliveCount}</span> / {st.totalPlayers}</div>
        <div>Question {q.index} of {st.show.totalQuestions}</div>
      </div>

      <QuestionCard
        question={q}
        nowOffsetMs={offset}
        selectedId={selected}
        disabled={locked}
        onSelect={(id) => submit(showId, q.id, id)}
      />

      <p className="text-xs text-white/60">Selected: {selected ?? '—'} {locked ? '(Locked)' : ''}</p>
    </div>
  )
}
