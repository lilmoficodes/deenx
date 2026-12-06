import { createFileRoute } from '@tanstack/solid-router'
import deenPage from '../../components/deen.page'
export const Route = createFileRoute('/deen/')({
  component: deenPage,
})

