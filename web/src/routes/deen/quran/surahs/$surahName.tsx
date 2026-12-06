import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/deen/quran/surahs/$surahName')({
  component: RouteComponent,
})
// surah name will be in slug
function RouteComponent() {
  return <div>Hello "/deen/quran/surahs/$surahName"!</div>
}
