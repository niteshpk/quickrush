import * as React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'

export function ProfilePage() {
  const qc = useQueryClient()
  const { data, error } = useQuery({ queryKey: ['me'], queryFn: api.me, retry: false })
  const { mutate, isPending } = useMutation({
    mutationFn: () => api.authAnonymous(),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['me'] }),
  })

  if (error) {
    return (
      <div className="space-y-3 rounded-2xl border border-white/10 bg-gray-900/40 p-6">
        <p className="text-white/80">You are not signed in.</p>
        <button
          className="rounded-lg bg-brand px-4 py-2 font-semibold hover:bg-brand/90 disabled:opacity-60"
          disabled={isPending}
          onClick={() => mutate()}
        >
          {isPending ? 'Signing in…' : 'Sign in Anonymously'}
        </button>
      </div>
    )
  }

  if (!data) return <div>Loading profile…</div>

  return (
    <div className="rounded-2xl border border-white/10 bg-gray-900/40 p-6">
      <h3 className="text-lg font-semibold">Profile</h3>
      <p className="mt-2 text-white/80">Display Name: <b>{data.displayName}</b></p>
      <p className="text-white/60 text-sm">User ID: {data.id}</p>
    </div>
  )
}
