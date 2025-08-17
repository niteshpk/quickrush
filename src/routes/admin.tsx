import * as React from 'react'
import { useShowStore } from '@/stores/showStore'

export function AdminPage() {
  const st = useShowStore(s => s.showState)
  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-6">
      <h3 className="text-lg font-semibold">Admin (Read-only Mirror)</h3>
      <pre className="mt-3 max-h-[50vh] overflow-auto rounded bg-black/40 p-3 text-xs">{JSON.stringify(st, null, 2)}</pre>
    </div>
  )
}
