import type { FastifyReply } from "fastify";
import { time_oneweek } from "../../utils/time";
import { DEENX_COOKIE } from "../env.provider";
const COOKIE_OPTIONS ={
    httpOnly : true,
    sameSite : "lax" as const,
    secure : process.env.NODE_ENV === "production",
    path : "/",
    maxAge : time_oneweek
}
export const setSessionCookie = (reply : FastifyReply, token : string) =>{
    reply.setCookie(DEENX_COOKIE, token, COOKIE_OPTIONS);
}
export const clearSessionCookie = (reply : FastifyReply) =>{
reply.clearCookie(DEENX_COOKIE, {
    path : "/",
    httpOnly : true,
    secure : process.env.NODE_ENV === "production",
    sameSite : "lax"
});
}