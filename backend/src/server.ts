import Fastify, { type FastifyInstance} from "fastify";
import  cors from "@fastify/cors"; 
import { CLIENT_URL, PORT } from "./env.provider";
import cookie from "@fastify/cookie";
import { postdraftSignupsController } from "./controllers/draftSignups/post.draftsignup";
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
app.post("/api/auth/signup", ()=>{});
app.post("/api/auth/draft", postdraftSignupsController);
await app.listen({
    port : PORT,
    host : "0.0.0.0"
})