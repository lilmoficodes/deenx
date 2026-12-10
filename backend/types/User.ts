export type User = {
    userId : string,
    fullName : string,
    username : string,
    password : string,
    email : string,
    passkeys : UserPasskey[],
}
export interface UserPasskey {
  credentialId: string;
  publicKey: Buffer;
  counter: number;
  transports?: string[];
  webAuthnUserID: string;
  createdAt: Date;
}