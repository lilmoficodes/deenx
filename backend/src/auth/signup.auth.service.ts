import argon2 from "argon2";
import { userModel } from "../models/user.model";
import { createSession } from "../sessions/session.service";
import { v4 as uuid } from "uuid";
import { ARGON2SECRET } from "../env.provider";
import type { UserPasskey } from "../../types/User";
import type { DeviceMetadata } from "../../types/device.profile.type";
type SignupParams = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  passkey: UserPasskey,
  device: {
    userAgent: string;
    ip: string;
    fingerprint: string;
    confidence  : number,
    metadata : DeviceMetadata,
  };
};

export const signupService = async ({
  fullName,
  username,
  email,
  password,
  device,
  passkey,
}: SignupParams) => {
  const userId = uuid();
  const hashedPassword = await argon2.hash(password, {
    type: argon2.argon2id,
    hashLength: 32,
    memoryCost: (22 * 1024),
    timeCost: 3,
    parallelism: 2, // later we will check cpu cores
    secret: Buffer.from(ARGON2SECRET),
  });

  try {
    const user = await userModel.create({
      userId,
      fullName,
      username,
      email,
      passkeys: [passkey],
      password: hashedPassword,
    });
    const session = await createSession({
      userId,
      device,
    });

    return {
      user: {
        userId: user.userId,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
      },
      session,
    };
  } catch (error) {
    // Remove the newly created account if session creation fails.
    await userModel.deleteOne({ userId });
    throw error;
  }
};