import { setupWorker } from 'msw/browser'
import { handlers } from './msw/handlers'

export const worker = setupWorker(...handlers)

export async function startMSW() {
  if (import.meta.env.PROD) return // usually don't run MSW in prod
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: '/mockServiceWorker.js' },
  })
}
