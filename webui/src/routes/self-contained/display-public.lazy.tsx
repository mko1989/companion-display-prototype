import React, { useEffect, useState } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { trpc, trpcWsClient } from '~/Resources/TRPC'
import { DisplayViewer } from '~/Displays/Viewer.js'

function RouteComponent() {
  const { shareId } = Route.useParams() as any
  const [displayId, setDisplayId] = useState<string | null | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    async function fetchDisplay() {
      try {
        const display = await (trpc as any).trpcClient.query('displays.getByShareId', { shareId })
        if (!cancelled) setDisplayId(display?.id ?? null)
      } catch (e) {
        if (!cancelled) setDisplayId(null)
        console.error(e)
      }
    }
    if (shareId) fetchDisplay()
    return () => {
      cancelled = true
    }
  }, [shareId])

  // Ensure ws client is started
  void trpcWsClient

  if (!shareId) return null
  if (displayId === undefined) return <div style={{ padding: 16 }}>Loading…</div>
  if (displayId === null) return <div style={{ padding: 16 }}>Display not found or not shared.</div>
  return <DisplayViewer id={displayId} />
}

export const Route = createLazyFileRoute('/display-public')({
  component: RouteComponent,
})

