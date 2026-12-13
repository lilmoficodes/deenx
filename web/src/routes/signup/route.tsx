import { createFileRoute, redirect } from '@tanstack/solid-router'
import SignupBeforeAuth from '../../components/beforeAuth/signup'
import { checkAuth } from '../../server/check.valid.auth'
export const Route = createFileRoute('/signup')({
  beforeLoad : async () =>{
      const session = await checkAuth();
      if(!session) return;
      if(session.sessionId && session.userId)
      {
       throw redirect({to : "/"});
      }  
  },
  component: () => SignupBeforeAuth,
})

