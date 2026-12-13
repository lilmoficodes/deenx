import { generateRegistrationOptions, type PublicKeyCredentialCreationOptionsJSON } from "@simplewebauthn/server";
import { passkeyConfig } from "../src/auth/passkey/passkey.config";
import { v4 as uuid } from "uuid";
import { passkeyAttemptModel } from "../src/models/passkey.signup.attempt.model";
import type { passkeyOptionsBody } from "../types/passkey.body.type";
export const createPasskeyRegistrationOptions = async ({username, fullName }: passkeyOptionsBody) => {
    const options : PublicKeyCredentialCreationOptionsJSON =  await generateRegistrationOptions({
        rpID: passkeyConfig.rpID,
        rpName: passkeyConfig.rpName,
        userName: username,
        userDisplayName: fullName,
        attestationType: "none",
        authenticatorSelection: {
            requireResidentKey: true,
            residentKey: "required",
            authenticatorAttachment: "platform",
        }
    });
    const attemptId = uuid();
    await passkeyAttemptModel.create({
        attemptId,
        webAuthnUserID : options.user.id,
        challenge : options.challenge,
        expiresAt  : new Date(Date.now() + 5  * 60 * 1000),
    });
    return {
        attemptId, options
    }
}