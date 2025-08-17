import * as React from 'react'
import { createRootRoute, createRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppShell } from './shell'
import { Lobby } from '@/routes/lobby'
import { Live } from '@/routes/show/live'
import { Results } from '@/routes/show/results'
import { ShowWrapper } from '@/routes/show/wrapper'
import { HistoryPage } from '@/routes/history'
import { ProfilePage } from '@/routes/profile'
import { AdminPage } from '@/routes/admin'

const queryClient = new QueryClient()

const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <AppShell />
    </QueryClientProvider>
  )
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Lobby,
})

const showRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/show/$showId',
  component: ShowWrapper,
})

const liveRoute = createRoute({
  getParentRoute: () => showRoute,
  path: '/live',
  component: Live,
})

const resultsRoute = createRoute({
  getParentRoute: () => showRoute,
  path: '/results',
  component: Results,
})

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/history',
  component: HistoryPage,
})

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: ProfilePage,
})

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage,
})

const routeTree = rootRoute.addChildren([indexRoute, showRoute.addChildren([liveRoute, resultsRoute]), historyRoute, profileRoute, adminRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export function AppRouter() {
  return <RouterProvider router={router} />
}
