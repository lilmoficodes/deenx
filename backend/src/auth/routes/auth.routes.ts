import type { FastifyInstance } from "fastify";
import { signupController } from "../auth.signup.controller";
import { passkeyRegistrationOptionsController } from "../passkey/passkey.controller";
import { authMiddleware } from "../auth.middleware";
import { connectDb } from "../../db/db";
import { logoutController } from "../../controllers/logout.controller";
import { loginController } from "../auth.login.controller";
import { loginPasskeyController } from "../passkey/login.passkey.controller";

export const authRoutes = async (fastify : FastifyInstance) =>{
await connectDb();
fastify.post("/signup", signupController);
fastify.post("/login", loginController);
fastify.post("/login/passkey", loginPasskeyController);
fastify.post("/logout", logoutController);
fastify.post("/passkey/registration-options", passkeyRegistrationOptionsController);

fastify.get("/me", {
  preHandler: authMiddleware,
}, async (request, reply) => {
  return reply.status(200).send({
    success: true,
    user: request.user,
  });
});
}