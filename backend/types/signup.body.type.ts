
import type { RegistrationResponseJSON } from "@simplewebauthn/server";
export type SignupBody = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  attemptId: string;
  credential: RegistrationResponseJSON;
};
