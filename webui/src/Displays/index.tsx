import React, { useMemo } from 'react'
import { trpc, useMutationExt } from '~/Resources/TRPC'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

export function DisplaysList(): React.JSX.Element {
	const listQuery = useQuery(trpc.displays.list.queryOptions())
	const createMutation = useMutationExt(trpc.displays.create.mutationOptions())
	const deleteMutation = useMutationExt(trpc.displays.delete.mutationOptions())
	const navigate = useNavigate()

	const rows = useMemo(() => listQuery.data ?? [], [listQuery.data])

	return (
		<div className="p-3">
			<div className="d-flex justify-content-between align-items-center mb-3">
				<h4 className="m-0">Displays</h4>
				<button
					className="btn btn-sm btn-primary"
					onClick={() =>
						createMutation.mutate({ name: 'New Display' }, {
							onSuccess: (result) => {
								listQuery.refetch()
								// Navigate to designer for the new display
								setTimeout(() => {
									navigate({ to: '/display/$displayId/designer', params: { displayId: result as any } as any })
								}, 100)
							}
						})
					}
				>
					New Display
				</button>
			</div>
			<div className="table-responsive">
				<table className="table table-sm">
					<thead>
						<tr>
							<th>Name</th>
							<th></th>
						</tr>
					</thead>
					<tbody>
						{rows.map((r: any) => (
							<tr key={r.id}>
								<td>{r.name}</td>
								<td className="text-end d-flex gap-2 justify-content-end">
									<a
										className="btn btn-sm btn-light"
										href={
											// build href without depending on router "to" typing
											`/viewer/${encodeURIComponent(r.id)}`
										}
										target="_blank"
										rel="noopener noreferrer"
									>
										Open viewer
									</a>
									<button
										className="btn btn-sm btn-secondary"
										onClick={() => navigate({ to: '/display/$displayId/designer', params: { displayId: r.id } as any })}
									>
										Open designer
									</button>
									<button
										className="btn btn-sm btn-outline-danger"
										onClick={() =>
											deleteMutation.mutate(
												{ id: r.id },
												{ onSuccess: () => listQuery.refetch() }
											)
										}
									>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}


