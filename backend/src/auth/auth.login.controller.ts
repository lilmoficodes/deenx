import type { FastifyReply, FastifyRequest } from "fastify";
import { verifyLoginCredentials } from "./login.auth.service";  
import { createPasskeyAuthentication } from "../../services/create.passkey.authentication";
type LoginBody = {
  email: string;
  password: string;
};

export const loginController = async (
  request: FastifyRequest<{ Body: LoginBody }>,
  reply: FastifyReply
) => {
  try {
    const { email, password } = request.body;

    if (!email?.trim() || !password) {
      return reply.status(400).send({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await verifyLoginCredentials({ email, password });

    if (!user) {
      return reply.status(401).send({
        success: false,
        message: "Invalid email or password",
      });
    }

    const result = await createPasskeyAuthentication({
      userId: user.userId,
      passkeys: user.passkeys,
    });

    return reply.status(200).send({
      success: true,
      ...result,
    });
  } catch (error) {
    request.log.error(error);

    return reply.status(500).send({
      success: false,
      message: "Unable to initiate login",
    });
  }
};