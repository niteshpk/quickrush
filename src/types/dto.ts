export type ShowStatus = 'SCHEDULED' | 'WARMUP' | 'LIVE' | 'PAUSED' | 'ENDED'

export interface ShowSummary {
  id: string
  title: string
  startAt: string      // ISO UTC
  totalQuestions: number
  prizePool: number    // paise
}

export interface Question {
  id: string
  index: number        // 1-based
  stem: string
  media?: { type: 'image' | 'video'; url: string }
  options: Array<{ id: string; label: 'A' | 'B' | 'C' | 'D'; text: string }>
  closesAt: string     // ISO UTC
  revealAt: string     // ISO UTC
}

export interface PlayerAnswer {
  questionId: string
  optionId: string
  answeredAt: string
}

export interface ShowState {
  show: ShowSummary
  status: ShowStatus
  currentQuestion?: Question
  questionIndex: number // 0..n
  aliveCount: number
  totalPlayers: number
  serverNow: string
}

export interface ResultSummary {
  showId: string
  winners: Array<{ userId: string; displayName: string; avatarUrl?: string }>
  prizePerWinner: number
  yourOutcome: 'WIN' | 'ELIMINATED' | 'SPECTATOR'
}

export interface User {
  id: string
  displayName: string
  avatarUrl?: string
  country?: string
}
