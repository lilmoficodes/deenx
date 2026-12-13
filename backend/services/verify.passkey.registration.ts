import { verifyRegistrationResponse , type RegistrationResponseJSON } from "@simplewebauthn/server";
import { passkeyConfig } from "../src/auth/passkey/passkey.config";
import { passkeyAttemptModel } from "../src/models/passkey.signup.attempt.model";
type VerfiyPasskeyParams = {
    attemptId : string,
    credential : RegistrationResponseJSON,
}

export const verifyPasskeyRegistration = async({attemptId, credential} : VerfiyPasskeyParams) =>{
const attempt = await passkeyAttemptModel.findOneAndDelete({
    attemptId,
    expiresAt : {$gt : new Date()},
});
if(!attempt)
{
    throw new Error("Invalid or expiry passkey attempt");

}
const verification = await verifyRegistrationResponse({
    response : credential,
    expectedChallenge : attempt.challenge,
    expectedOrigin : passkeyConfig.origin,
    expectedRPID : passkeyConfig.rpID,
    requireUserVerification : true,
});
if(!verification.verified)
{
    throw new Error("Passkey verification failed");
}
const {credential : registeredCredential} = verification.registrationInfo;
return {
    credentialId : registeredCredential.id,
    publicKey : Buffer.from(registeredCredential.publicKey),
    counter  : registeredCredential.counter,
    transports : registeredCredential.transports,
    webAuthnUserID : attempt.webAuthnUserID,
    createdAt : new Date(),
}
}
