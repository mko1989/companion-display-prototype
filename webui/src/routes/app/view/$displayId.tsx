import { createFileRoute } from '@tanstack/react-router'
import React from 'react'
import { DisplayViewer } from '~/Displays/Viewer.js'

function RouteComponent() {
  const { displayId } = Route.useParams() as any
  return (
    <div className="secondary-panel-simple-body no-scroll">
      {displayId ? (
        <DisplayViewer id={displayId} />
      ) : (
        <div className="p-3">
          <h4>Viewer</h4>
          <p className="text-muted">No display ID provided in route.</p>
        </div>
      )}
    </div>
  )
}

export const Route = createFileRoute('/_app/view/$displayId' as any)({
  component: RouteComponent,
})


