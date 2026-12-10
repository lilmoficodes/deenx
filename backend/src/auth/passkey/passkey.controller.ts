import type { FastifyReply, FastifyRequest } from "fastify";
import type { passkeyOptionsBody } from "../../../types/passkey.body.type";
import { createPasskeyRegistrationOptions } from "../../../services/create.passkey.registration";
export const passkeyRegistrationOptionsController = async (req : FastifyRequest<{Body : passkeyOptionsBody}>, reply : FastifyReply) =>{
try {
   const {fullName, username} = req.body; 
   if(!username || !fullName)
   {
    return reply.status(400).send({
        success : false,
        message  : "Username and Full Name is required",
    });
   }
   const result = await createPasskeyRegistrationOptions({
    username : username.trim().toLowerCase(),
    fullName : fullName.trim(),
   });
   return reply.status(200).send({
    success : true,
    ...result,
   });
} catch (error) {
    req.log.error(error);
    return reply.status(500).send({
        success  : false,
        message  : "Failed to generate passkey options",
    });
}
} 