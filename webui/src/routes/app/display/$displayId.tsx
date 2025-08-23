import { createFileRoute } from '@tanstack/react-router'

// Parent route for a Display. Child routes (e.g. designer, viewer) render under this.
export const Route = createFileRoute('/_app/display/$displayId' as any)({})


