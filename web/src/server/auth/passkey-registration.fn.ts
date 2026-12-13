
import { createServerFn } from "@tanstack/solid-start";
import { BACKEND_URL } from "../../../env.provider"; 
type PasskeyOptionsInput = {
  username: string;
  fullName: string;
};

export const createPasskeyRegistrationOptions = createServerFn({
  method: "POST",
})
  .validator((data: PasskeyOptionsInput) => data)
  .handler(async ({ data }) => {
    const response = await fetch(
      `${BACKEND_URL}/api/auth/passkey/registration-options`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.username,
          fullName: data.fullName,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Failed to generate passkey options"
      );
    }

    return result;
  });
