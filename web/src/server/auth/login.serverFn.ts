import { createServerFn } from "@tanstack/solid-start";
import type { LoginType } from "../../../types/login.type";
import { BACKEND_URL } from "../../../env.provider";
import type { PublicKeyCredentialRequestOptionsJSON } from "@simplewebauthn/server";
type ReturnType = {
options: PublicKeyCredentialRequestOptionsJSON,
attemptId : string,
}
export const loginWithCredentials = createServerFn({
    method : "POST",
}).validator((data : LoginType)=>data).handler(async  ({data}) : Promise<ReturnType>=>{
    const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method : "POST",
        headers : {
            "Content-Type" : "application/json",
        },
        body : JSON.stringify(data),
    });
    const result   = await response.json();
    if(!response.ok)
    {
        throw new Error(result.message || "Login Failed");
    }
    return result;
});