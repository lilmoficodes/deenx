import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/deen/quran')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/deen/quran"!</div>
}
