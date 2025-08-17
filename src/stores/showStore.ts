import { create } from 'zustand'
import type { ShowState, PlayerAnswer } from '@/types/dto'
import { connectWS, type WSMessage } from '@/lib/wsClient'
import { api } from '@/lib/api'

type ConnStatus = 'connecting' | 'open' | 'closed'

type State = {
  connection: { status: ConnStatus; rttMs?: number }
  showState: ShowState | null
  answers: Record<string, PlayerAnswer>
  timeOffsetMs: number
  connect: (showId: string) => void
  disconnect: () => void
  submitAnswer: (showId: string, questionId: string, optionId: string) => Promise<void>
}

let wsHandle: ReturnType<typeof connectWS> | null = null

export const useShowStore = create<State>((set, get) => ({
  connection: { status: 'closed' },
  showState: null,
  answers: {},
  timeOffsetMs: 0,

  connect: async (showId: string) => {
    if (wsHandle) wsHandle.close()
    set({ connection: { status: 'connecting' } })

    // time sync
    try {
      const { serverNow } = await api.time()
      const offset = new Date(serverNow).getTime() - Date.now()
      set({ timeOffsetMs: offset })
    } catch {}

    wsHandle = connectWS(import.meta.env.VITE_WS_URL || 'mock://quiz')
    wsHandle.onMessage((msg: WSMessage) => {
      if (msg.type === 'SHOW_STATUS') {
        set(s => ({ showState: s.showState ? { ...s.showState, status: msg.status, serverNow: msg.serverNow } : s.showState }))
        set({ connection: { status: 'open' } })
      }
      if (msg.type === 'QUESTION_START') {
        set(s => ({
          showState: s.showState
            ? { ...s.showState, currentQuestion: msg.question, questionIndex: msg.question.index - 1, status: 'LIVE', serverNow: msg.serverNow }
            : {
                show: { id: showId, title: 'QuizRush Live', startAt: new Date().toISOString(), totalQuestions: 5, prizePool: 1000000 },
                status: 'LIVE',
                currentQuestion: msg.question,
                questionIndex: msg.question.index - 1,
                aliveCount: 500,
                totalPlayers: 500,
                serverNow: msg.serverNow,
              }
        }))
      }
      if (msg.type === 'QUESTION_LOCK') {
        // no-op (UI uses closesAt); could set a flag if needed
      }
      if (msg.type === 'QUESTION_REVEAL') {
        // keep currentQuestion but could annotate reveal data
      }
      if (msg.type === 'PLAYER_COUNTS') {
        set(s => s.showState ? ({ showState: { ...s.showState, aliveCount: msg.aliveCount, totalPlayers: msg.totalPlayers } }) : s)
      }
      if (msg.type === 'SHOW_END') {
        set(s => s.showState ? ({ showState: { ...s.showState, status: 'ENDED', serverNow: msg.serverNow } }) : s)
      }
    })
  },

  disconnect: () => {
    if (wsHandle) {
      wsHandle.close()
      wsHandle = null
    }
    set({ connection: { status: 'closed' } })
  },

  submitAnswer: async (showId, questionId, optionId) => {
    const clientTs = new Date().toISOString()
    set(s => ({
      answers: {
        ...s.answers,
        [questionId]: { questionId, optionId, answeredAt: clientTs },
      }
    }))
    try {
      await api.submitAnswer(showId, { questionId, optionId, clientTs })
    } catch {}
  },
}))
