import React from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { DisplayViewer } from '~/Displays/Viewer.js'

function RouteComponent() {
  const { displayId } = Route.useParams() as any
  return <DisplayViewer id={displayId} />
}

export const Route = createLazyFileRoute('/viewer/$displayId' as any)({
  component: RouteComponent,
})


