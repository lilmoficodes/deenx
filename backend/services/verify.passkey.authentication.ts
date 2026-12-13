import {
  verifyAuthenticationResponse,
  type AuthenticationResponseJSON,
} from "@simplewebauthn/server";

import { passkeyConfig } from "../src/auth/passkey/passkey.config";
import { passkeyAuthenticationAttemptModel } from "../src/models/passkey.login.attempt.model"; 
import { userModel } from "../src/models/user.model";

type VerifyPasskeyAuthenticationParams = {
  attemptId: string;
  credential: AuthenticationResponseJSON;
};

export const verifyPasskeyAuthentication = async ({
  attemptId,
  credential,
}: VerifyPasskeyAuthenticationParams) => {
  // Consume the attempt to prevent replay.
  const attempt = await passkeyAuthenticationAttemptModel.findOneAndDelete({
    attemptId,
    expiresAt: { $gt: new Date() },
  });

  if (!attempt) {
    throw new Error("Invalid or expired passkey attempt");
  }

  // Find the account and matching passkey.
  const user = await userModel.findOne({
    userId: attempt.userId,
    "passkeys.credentialId": credential.id,
  });

  if (!user) {
    throw new Error("Passkey not found");
  }

  const passkey = user.passkeys.find(
    (item) => item.credentialId === credential.id
  );

  if (!passkey) {
    throw new Error("Passkey not found");
  }

  const verification = await verifyAuthenticationResponse({
    response: credential,
    expectedChallenge: attempt.challenge,
    expectedOrigin: passkeyConfig.origin,
    expectedRPID: passkeyConfig.rpID,
    credential: {
      id: passkey.credentialId,
      publicKey: new Uint8Array(passkey.publicKey),
      counter: passkey.counter,
      transports: passkey.transports as any,
    },
    requireUserVerification: true,
  });

  if (!verification.verified) {
    throw new Error("Passkey verification failed");
  }

  // Update the authenticator counter.
  passkey.counter = verification.authenticationInfo.newCounter;

  await user.save();

  return {
    userId: user.userId,
  };
};