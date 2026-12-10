import { WEBAUTHN_ORIGIN, WEBAUTHN_RP_ID } from "../../env.provider"

type config = {
    rpName : string,
    rpID : string,
    origin : string,
}
export const passkeyConfig :config = {
rpID : WEBAUTHN_RP_ID,
rpName : "DeenX",
origin : WEBAUTHN_ORIGIN,
}