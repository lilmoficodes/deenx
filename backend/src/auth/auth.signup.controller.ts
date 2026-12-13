import type { FastifyReply, FastifyRequest } from "fastify";
import { signupService } from "./signup.auth.service";
import { setSessionCookie } from "../sessions/session.cookie";
import type { SignupBody } from "../../types/signup.body.type";
import { verifyPasskeyRegistration } from "../../services/verify.passkey.registration";
import type { UserPasskey } from "../../types/User";
export const signupController = async (
  request: FastifyRequest<{ Body: SignupBody }>,
  reply: FastifyReply
) => {
  try {
    const { fullName, username, email, password, attemptId, credential } = request.body;

    // Basic validation
    if (!fullName || !username || !email || !password || !attemptId || !credential) {
      return reply.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const fingerprint = request.headers["x-device-fingerprint"];

    if (typeof fingerprint !== "string" || !fingerprint.trim()) {
      return reply.status(400).send({
        success: false,
        message: "Device fingerprint is required",
      });
    }
    // verify the passkey
    const passkey : UserPasskey = await verifyPasskeyRegistration({
      attemptId,
      credential
    });
    const result = await signupService({
      fullName: fullName.trim(),
      username: username.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      password,
      passkey,
      device: {
        userAgent: request.headers["user-agent"] ?? "unknown",
        ip: request.ip,
        fingerprint,
      },
    });

    setSessionCookie(reply, result.session.token);

    return reply.status(201).send({
      success: true,
      message: "Account created successfully",
      user: result.user,
      expiresAt: result.session.expiresAt,
    });
  } catch (error) {
    request.log.error(error);

    // MongoDB duplicate-key error
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return reply.status(409).send({
        success: false,
        message: "Username or email already exists",
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Something went wrong",
    });
  }
};