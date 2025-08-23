import { createFileRoute } from '@tanstack/react-router'
import React from 'react'
import { DisplayDesigner } from '~/Displays/Designer.js'

function RouteComponent() {
  const { displayId } = Route.useParams() as any
  return (
    <div className="secondary-panel-simple-body no-scroll" style={{ height: '100%', maxHeight: '100%', overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
      {displayId ? (
        <DisplayDesigner id={displayId} />
      ) : (
        <div className="p-3">
          <h4>Designer</h4>
          <p className="text-muted">No display ID provided in route.</p>
        </div>
      )}
    </div>
  )
}

export const Route = createFileRoute('/_app/display/$displayId/designer' as any)({
  component: RouteComponent,
})


