import mongoose from "mongoose";
import type { User, UserPasskey } from "../../types/User";
const passkeySchema = new mongoose.Schema<UserPasskey>({
  credentialId: {
    type: String,
    required: true,
  },
  publicKey: {
    type: Buffer,
    required: true,
  },
  counter: {
    type: Number,
    required: true,
  },
  transports: {
    type: [String],
    default: [],
  },
  webAuthnUserID: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
  },

});
const userSchema = new mongoose.Schema<User>({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    lowercase: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  username: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    index: true,
  },
  fullName: {
    type: String,
    required: true,
    minLength: 2,
  },
  passkeys : {
    type : [passkeySchema],
    default : [],
  }
}, { timestamps: true });

export const userModel = mongoose.model("users", userSchema);