import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/deen/prayer-times')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/deen/prayer-times"!</div>
}
