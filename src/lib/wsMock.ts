// A tiny in-memory WebSocket simulator that emits a full quiz show flow.
import { WSHandle } from './wsClient'
import { Question, ShowState } from '@/types/dto'

function delay(ms: number) { return new Promise(res => setTimeout(res, ms)) }

export function createMockWS(_url: string): WSHandle {
  const listeners: Array<(msg: any) => void> = []
  let closed = false
  let questionIndex = -1
  const totalQuestions = 5
  const perQuestionMs = 10000
  const revealMs = 2500
  const intermissionMs = 1500

  function emit(msg: any) {
    if (!closed) listeners.forEach(l => l(msg))
  }

  async function run() {
    emit({ type: 'SHOW_STATUS', status: 'WARMUP', serverNow: new Date().toISOString() })
    await delay(1500)
    emit({ type: 'SHOW_STATUS', status: 'LIVE', serverNow: new Date().toISOString() })

    for (let i = 0; i < totalQuestions; i++) {
      questionIndex = i
      const now = Date.now()
      const closesAt = new Date(now + perQuestionMs).toISOString()
      const revealAt = new Date(now + perQuestionMs + revealMs).toISOString()
      const q: Question = {
        id: `q${i+1}`,
        index: i + 1,
        stem: `Which option is correct for question ${i+1}?`,
        options: [
          { id: 'oa', label: 'A', text: 'Alpha' },
          { id: 'ob', label: 'B', text: 'Bravo' },
          { id: 'oc', label: 'C', text: 'Charlie' },
          { id: 'od', label: 'D', text: 'Delta' },
        ],
        closesAt,
        revealAt,
      }
      emit({ type: 'QUESTION_START', question: q, serverNow: new Date().toISOString() })
      await delay(perQuestionMs)
      emit({ type: 'QUESTION_LOCK', questionId: q.id, serverNow: new Date().toISOString() })
      await delay(revealMs)
      const correct = ['oa','ob','oc','od'][i % 4]
      const stats = { oa: 123, ob: 98, oc: 210, od: 77 }
      emit({ type: 'QUESTION_REVEAL', questionId: q.id, correctOptionId: correct, stats })
      await delay(intermissionMs)
      emit({ type: 'PLAYER_COUNTS', aliveCount: 500 - i * 73, totalPlayers: 500 })
    }

    await delay(500)
    emit({
      type: 'SHOW_END',
      result: {
        showId: 'show-1',
        winners: Array.from({ length: 7 }).map((_, i) => ({ userId: `u${i}`, displayName: `Winner ${i+1}` })),
        prizePerWinner: 142857,
        yourOutcome: 'SPECTATOR'
      },
      serverNow: new Date().toISOString()
    })
  }

  // kick off
  run()

  return {
    send: (_msg) => {},
    close: () => { closed = true },
    onMessage: (cb) => { listeners.push(cb) },
  }
}
