import { createFileRoute, Outlet } from '@tanstack/react-router'
import React from 'react'
import { DisplaysList } from '~/Displays/index.js'

function RouteComponent() {
	return (
		<div className="secondary-panel-simple-body no-scroll" style={{ height: '100%', maxHeight: '100%', overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
			<DisplaysList />
			<Outlet />
		</div>
	)
}

export const Route = createFileRoute('/_app/display' as any)({
	component: RouteComponent,
})


