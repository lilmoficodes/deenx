
import type { RegistrationResponseJSON } from "@simplewebauthn/server";
import type { DeviceProfile } from "./device.profile.type";
export type SignupBody = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  attemptId: string;
  credential: RegistrationResponseJSON;
  device: DeviceProfile;
};
