import { randomBytes, createHash } from "node:crypto";
import { sessionModel } from "../models/session.model";
import type { CreateSessionParams } from "./session.types";
import { time_one_month_ms } from "../../utils/time";
const SESSION_TTL = time_one_month_ms;
export const createSession = async ({ userId, device }: CreateSessionParams) => {
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha512").update(token).digest("hex");
    const expiresAt = new Date(Date.now() + SESSION_TTL);
    const session = await sessionModel.create({
        userId,
        tokenHash,
        expiresAt,
        lastUsedAt: new Date(),
        revokedAt: null,
        device,
    });
    return {
        token,
        sessionId: session._id.toString(),
        expiresAt
    }
}

export const validateSession = async (token : string) =>{
if(!token || !/^[a-f0-9]{64}$/i.test(token))
{
    return null;
}
const tokenHash = createHash("sha512").update(token).digest("hex");
const session = await sessionModel.findOne({
    tokenHash,
    revokedAt : null,
    expiresAt : {$gt : new Date()}
}).lean();
if(!session)
{
    return null;
}
await sessionModel.updateOne(
    {_id : session._id},
    {$set : {lastUsedAt  : new Date()}}
)
return {
    userId : session.userId,
    sessionId : session._id.toString(),
    device : session.device,
    expiresAt : session.expiresAt,
}
}

export const revokeSession = async (token: string) => {
    if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
        return false;
    }

    const tokenHash = createHash("sha512")
        .update(token)
        .digest("hex");

    const result = await sessionModel.updateOne(
        {
            tokenHash,
            revokedAt: null,
        },
        {
            $set: {
                revokedAt: new Date(),
            },
        }
    );
    return result.modifiedCount === 1;
};

export const revokeAllSessions = async (userId: string) => {
    if (!userId) {
        return 0;
    }

    const result = await sessionModel.updateMany(
        {
            userId,
            revokedAt: null,
        },
        {
            $set: {
                revokedAt: new Date(),
            },
        }
    );

    return result.modifiedCount;
};