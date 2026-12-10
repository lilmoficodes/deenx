import mongoose from "mongoose";

const passkeyAttemptSchema = new mongoose.Schema({
  attemptId: {
    type: String,
    required: true,
    unique: true,
  },
  challenge: {
    type: String,
    required: true,
  },
  webAuthnUserID: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 },
  },
});

export const passkeyAttemptModel = mongoose.model(
  "passkey_attempts",
  passkeyAttemptSchema,
);