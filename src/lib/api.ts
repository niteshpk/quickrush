import { ShowState, ShowSummary, ResultSummary, User } from '@/types/dto'

const BASE = import.meta.env.VITE_API_BASE_URL || '/api'

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`)
  return res.json()
}

async function post<T>(path: string, body: any): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`)
  return res.json()
}

export const api = {
  time: () => get<{ serverNow: string }>('/time'),
  nextShow: () => get<ShowSummary>('/shows/next'),
  showById: (id: string) => get<ShowSummary & { status: string }>(`/shows/${id}`),
  showState: (id: string) => get<ShowState>(`/shows/${id}/state`),
  showHistory: (id: string) => get<any[]>(`/shows/${id}/history`),
  me: () => get<User>('/me'),
  authAnonymous: () => post<User>('/auth/anonymous', {}),
  submitAnswer: (id: string, payload: { questionId: string; optionId: string; clientTs: string }) =>
    post<{ accepted: boolean }>(`/shows/${id}/answers`, payload),
}
