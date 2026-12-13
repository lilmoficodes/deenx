import type { FastifyReply, FastifyRequest } from "fastify";
import { DEENX_COOKIE } from "../env.provider";
import { revokeSession } from "../sessions/session.service";

export const logoutController = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const token = request.cookies[DEENX_COOKIE];

    if (token) {
      await revokeSession(token);
    }

    reply.clearCookie(DEENX_COOKIE, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return reply.status(200).send({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    request.log.error(error);

    return reply.status(500).send({
      success: false,
      message: "Failed to log out",
    });
  }
};