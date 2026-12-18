import { createFileRoute, redirect } from '@tanstack/solid-router'
import LoginBeforeAuth from '../../components/beforeAuth/login'
import { checkAuth } from '../../server/check.valid.auth'

export const Route = createFileRoute('/login')({
  component: RouteComponent,
  beforeLoad : async () =>{
  const session = await checkAuth();
  if(!session) return;
  if(session.sessionId && session.userId)
  {
      throw redirect({to : "/"});
  }
  },
})

function RouteComponent() {
  return <LoginBeforeAuth />
}
