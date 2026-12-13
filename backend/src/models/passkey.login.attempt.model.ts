import mongoose, { Schema } from "mongoose";

const passkeyAuthenticationAttemptSchema = new Schema(
  {
    attemptId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: String,
      required: true,
    },
    challenge: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      expires: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const passkeyAuthenticationAttemptModel =
  mongoose.model(
    "PasskeyAuthenticationAttempt",
    passkeyAuthenticationAttemptSchema
  );