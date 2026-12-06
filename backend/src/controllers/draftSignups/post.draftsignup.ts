import type { FastifyReply, FastifyRequest } from "fastify";
import { connectDb } from "../../db/db"
import { draftSignupModel } from "../../models/draft.signup.model";
import argon2 from "argon2";
import { ARGON2SECRET } from "../../env.provider";
type _RequestType = {
    email: string,
    username: string,
    password: string,
    fullName: string,
}
export const postdraftSignupsController = async (req: FastifyRequest<{ Body: _RequestType }>, reply: FastifyReply) => {
    const { email, username, password, fullName } = req.body;
    await connectDb();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedFullName = fullName.trim();
    try {
        const existingUser = await draftSignupModel.findOne({ email: normalizedEmail, username: normalizedUsername });
        const passwordHash = await argon2.hash(password, {
            type: argon2.argon2id,
            hashLength: 40,
            parallelism: 8,
            timeCost: 3,
            memoryCost: (22 * 1024),
            secret: Buffer.from(ARGON2SECRET),

        });
        if (!existingUser) {
            const newUser = await draftSignupModel.create({
                email: normalizedEmail,
                username: normalizedUsername,
                fullName: normalizedFullName,
                passwordHash,
            })
            console.log(newUser);
            return reply.status(200).send({
                success: true,
                message: "New User created successfully"
            });
        }
        else {
            const updatedUser = await draftSignupModel.updateOne(
                {_id : existingUser._id},
                {
                $set: {
                    username,
                    fullName,
                    email,
                    passwordHash,
                }
            });
            console.log(updatedUser);

            return reply.status(200).send({
                success: true,
                message: "Password updated successfully"
            });
        }
    } catch (error) {
        console.error("Draft Error ", error instanceof Error && error.message);
        reply.status(500).send({
            success: false,
            message: "Can't Draft, Try again later"
        });
    };


}

