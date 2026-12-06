import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/deen/quran/surahs')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/deen/quran/surahs"!</div>
}
