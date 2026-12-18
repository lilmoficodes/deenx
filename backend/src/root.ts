import Fastify, { type FastifyInstance} from "fastify";
import  cors from "@fastify/cors"; 
import { CLIENT_URL, PORT } from "./env.provider";
import cookie from "@fastify/cookie";
import { authRoutes } from "./auth/routes/auth.routes";
import { surahRoutes } from "./auth/routes/surahs.routes";
const app : FastifyInstance = Fastify({
    logger : true,
});
app.addHook("onRequest", async (req) => {
    console.log("Content-Type:", req.headers["content-type"]);
});
app.decorateRequest("user");
await app.register(cookie)
await app.register(cors, {
    origin : CLIENT_URL,
    credentials : true,
})
await app.register(authRoutes, {
    prefix : "/api/auth",  // for auth routes and signups
});
await app.register(surahRoutes, {
    prefix : "/api"
});
await app.listen({
    port : PORT,
    host : "0.0.0.0"
})