import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import  cors from "@fastify/cors"; 
import { CLIENT_URL, PORT } from "./env.provider";
import cookie from "@fastify/cookie";
const app : FastifyInstance = Fastify({
    logger : true,
});
app.decorateRequest("user");
await app.register(cookie)
await app.register(cors, {
    origin : CLIENT_URL,
    credentials : true,
})
app.post("/api/auth/signup", ()=>{});
await app.listen({
    port : PORT,
    host : "0.0.0.0"
})