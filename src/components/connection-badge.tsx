import * as React from 'react'
import { useShowStore } from '@/stores/showStore'

export function ConnectionBadge() {
  const status = useShowStore(s => s.connection.status)
  return (
    <span className="rounded-full border border-white/10 px-2 py-1 text-xs">
      WS: <span className={status === 'open' ? 'text-green-400' : status === 'connecting' ? 'text-yellow-300' : 'text-red-400'}>{status}</span>
    </span>
  )
}
