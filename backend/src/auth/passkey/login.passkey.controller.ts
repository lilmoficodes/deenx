import type { FastifyReply, FastifyRequest } from "fastify";
import { verifyPasskeyAuthentication } from "../../../services/verify.passkey.authentication"; 
import { createSession } from "../../sessions/session.service";
import { setSessionCookie } from "../../sessions/session.cookie";
import type { AuthenticationResponseJSON } from "@simplewebauthn/server";
type LoginPasskeyBody = {
  attemptId: string;
  credential: AuthenticationResponseJSON;
};
export const loginPasskeyController = async (
  request: FastifyRequest<{ Body: LoginPasskeyBody }>,
  reply: FastifyReply
) => {
  try {
    const { attemptId, credential } = request.body;

    if (!attemptId || !credential) {
      return reply.status(400).send({
        success: false,
        message: "Attempt ID and credential are required",
      });
    }

    const verification = await verifyPasskeyAuthentication({
      attemptId,
      credential,
    });

    const device = {
      userAgent: request.headers["user-agent"] || "Unknown",
      ip: request.ip,
      fingerprint: request.headers["x-device-fingerprint"] as string || "Unknown",
    };

    const session = await createSession({
      userId: verification.userId,
      device,
    });

    setSessionCookie(reply, session.token);

    return reply.status(200).send({
      success: true,
      message: "Login successful",
      userId: verification.userId,
      sessionId: session.sessionId,
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    request.log.error(error);

    return reply.status(401).send({
      success: false,
      message: "Passkey authentication failed",
    });
  }
};