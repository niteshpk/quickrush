import * as React from 'react'
import type { Question } from '@/types/dto'
import { TimerRing } from './timer-ring'

type Props = {
  question: Question
  disabled?: boolean
  nowOffsetMs?: number
  selectedId?: string
  onSelect: (id: string) => void
}

export function QuestionCard({ question, disabled, nowOffsetMs, selectedId, onSelect }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Q{question.index}. {question.stem}</h3>
        <TimerRing closesAt={question.closesAt} nowOffsetMs={nowOffsetMs} />
      </div>
      <div className="mt-4">
        <div className="mt-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {question.options.map(o => (
              <button
                key={o.id}
                disabled={disabled}
                onClick={() => onSelect(o.id)}
                className={`rounded-xl border px-4 py-3 text-left transition
                  ${disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-white/5'}
                  ${selectedId === o.id ? 'border-brand bg-brand/10' : 'border-white/10'}`}
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-xs">{o.label}</span>
                  <span>{o.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
