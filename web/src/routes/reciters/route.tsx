import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/reciters')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/reciters"!</div>
}
