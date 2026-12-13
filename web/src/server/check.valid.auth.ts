import { createServerFn } from "@tanstack/solid-start";
import { getCookie } from "@tanstack/solid-start/server";
import { BACKEND_URL } from "../../env.provider";
import type { SessionAuthResponse } from "../../types/session.auth.response";
export const checkAuth = createServerFn({
  method: "GET",
}).handler(async () : Promise<SessionAuthResponse | null> => {
  const token = getCookie("__Secure_deenx_session");

  if (!token) {
    return null;
  }

  const response = await fetch(
    `${BACKEND_URL}/api/auth/me`,
    {
      method: "GET",
      headers: {
        Cookie: `__Secure_deenx_session=${token}`,
      },
    }
  );

  if (!response.ok) {
    return null;
  }

  const result  = await response.json();
  console.log(result.user);

  return result.success ? result.user  : null;
});