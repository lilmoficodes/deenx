import type { FastifyReply, FastifyRequest } from "fastify";
import { DEENX_COOKIE } from "../env.provider";
import { validateSession } from "../sessions/session.service";
export const authMiddleware = async (request : FastifyRequest, reply : FastifyReply) =>
{
const token = request.cookies[DEENX_COOKIE];
if(!token)
{
    return reply.status(400).send({
        success : false,
        message : "Authentication required"
    })
}
const session = await validateSession(token);
if(!session)
{
    return reply.status(401).send({
        success : false,
        message  : "Invalid or expired session",
    })
}
request.user = {
    userId  : session.userId,
    sessionId  : session.sessionId,
}
}
