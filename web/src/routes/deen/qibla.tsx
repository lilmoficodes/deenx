import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/deen/qibla')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/deen/qibla"!</div>
}
