import { http, HttpResponse } from 'msw'
import type { ShowState, ShowSummary, User } from '@/types/dto'

let currentUser: User | null = null

const show: ShowSummary = {
  id: 'show-1',
  title: 'QuizRush Live',
  startAt: new Date(Date.now() + 10_000).toISOString(),
  totalQuestions: 5,
  prizePool: 1000000, // 10,000.00
}

let showState: ShowState = {
  show,
  status: 'SCHEDULED',
  currentQuestion: undefined,
  questionIndex: 0,
  aliveCount: 0,
  totalPlayers: 0,
  serverNow: new Date().toISOString(),
}

export const handlers = [
  http.get('/api/time', () => {
    return HttpResponse.json({ serverNow: new Date().toISOString() })
  }),

  http.get('/api/shows/next', () => {
    return HttpResponse.json(show)
  }),

  http.get('/api/shows/:id', ({ params }) => {
    return HttpResponse.json({ ...show, status: showState.status })
  }),

  http.get('/api/shows/:id/state', ({ params }) => {
    return HttpResponse.json(showState)
  }),

  http.get('/api/shows/:id/history', ({ params }) => {
    const items = Array.from({ length: show.totalQuestions }).map((_, i) => ({
      index: i + 1,
      correctOptionId: ['oa','ob','oc','od'][i % 4],
      stats: { oa: 123, ob: 98, oc: 210, od: 77 }
    }))
    return HttpResponse.json(items)
  }),

  http.post('/api/auth/anonymous', async () => {
    currentUser = {
      id: 'u-demo',
      displayName: 'Player',
      country: 'IN',
    }
    return HttpResponse.json(currentUser)
  }),

  http.get('/api/me', () => {
    if (!currentUser) {
      return new HttpResponse('Unauthorized', { status: 401 })
    }
    return HttpResponse.json(currentUser)
  }),

  http.post('/api/shows/:id/answers', async ({ request }) => {
    // Accept everything in POC
    return HttpResponse.json({ accepted: true })
  }),
]
