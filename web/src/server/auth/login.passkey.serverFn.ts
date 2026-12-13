import type { AuthenticationResponseJSON } from "@simplewebauthn/server";
import { createServerFn } from "@tanstack/solid-start";
import { BACKEND_URL } from "../../../env.provider";
import { appendResponseHeader } from "@tanstack/solid-start/server";
type LoginPasskeyParams = {
attemptId : string,
credential : AuthenticationResponseJSON,
};
export const loginWithPasskey = createServerFn({
    method : "POST",
}).validator((data: LoginPasskeyParams) => data).
handler(async ({data}) =>{
    const response = await fetch(`${BACKEND_URL}/api/auth/login/passkey`, {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(data),
    });
    const result = await response.json();
    if(!response.ok)
    {
        throw new Error(result.message || "Passkey verfication failed");
    }
    const cookies = response.headers.getSetCookie();
    for(const cookie of cookies)
    {
        appendResponseHeader("Set-Cookie", cookie);
    }
    return result;
});