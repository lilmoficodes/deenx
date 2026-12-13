import {
  generateAuthenticationOptions,
} from "@simplewebauthn/server";

import { v4 as uuid } from "uuid";
import { passkeyConfig } from "../src/auth/passkey/passkey.config"; 
import { passkeyAuthenticationAttemptModel } from "../src/models/passkey.login.attempt.model"; 
import type { AuthenticatorTransport} from "@simplewebauthn/server";
type CreateAuthenticationParams = {
  userId: string;
  passkeys: {
    credentialId: string;
    transports?: string[];
  }[];
};

export const createPasskeyAuthentication = async ({
  userId,
  passkeys,
}: CreateAuthenticationParams) => {
  const options = await generateAuthenticationOptions({
    rpID: passkeyConfig.rpID,
    allowCredentials: passkeys.map((passkey) => ({
      id: passkey.credentialId,
      transports: passkey.transports as AuthenticatorTransport[] | undefined,
    })),
    userVerification: "required",
  });

  const attemptId = uuid();

  await passkeyAuthenticationAttemptModel.create({
    attemptId,
    userId,
    challenge: options.challenge,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  return {
    attemptId,
    options,
  };
};