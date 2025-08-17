// Swappable WebSocket client. If VITE_WS_URL starts with 'mock://', we use the mock.
import { createMockWS } from './wsMock'

export type WSMessage = { type: string; [k: string]: any }
export type WSHandle = {
  send: (msg: WSMessage) => void
  close: () => void
  onMessage: (cb: (msg: WSMessage) => void) => void
}

export function connectWS(url: string): WSHandle {
  if (url.startsWith('mock://')) {
    return createMockWS(url)
  }
  const ws = new WebSocket(url)
  const listeners: Array<(m: WSMessage) => void> = []
  ws.addEventListener('message', ev => {
    try {
      const data = JSON.parse(ev.data)
      listeners.forEach(l => l(data))
    } catch {}
  })
  return {
    send: (m) => ws.readyState === WebSocket.OPEN && ws.send(JSON.stringify(m)),
    close: () => ws.close(),
    onMessage: (cb) => { listeners.push(cb) },
  }
}
