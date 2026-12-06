import mongoose from "mongoose";
type sessionSchemaType = {
    tokenHash: string,
    userId: string,
    expiresAt: Date,
    lastUsedAt: Date,
    revokedAt: Date | null,
    device: {
        userAgent: string,
        ip: string,
        fingerprint: string,
    }
}
const sessionSchema = new mongoose.Schema<sessionSchemaType>({
    device: {
        userAgent: { type: String, required: true },
        ip: { type: String, required: true },
        fingerprint: { type: String, required: true, index: true }
    },
    userId: {
        type: String,
        required: true,
        unique: true,
    },
    tokenHash: {
        type: String,
        required: true,
        unique: true,
    },
    lastUsedAt: {
        type: Date,
        default: Date.now,
    },
    revokedAt: {
        type: Date,
        default: null
    },
    expiresAt: {
        type: Date,
        required : true,
    }
}, { timestamps: true })
sessionSchema.index(
    { expiresAt: 1, },
    { expireAfterSeconds: 0 },
)

export const sessionModel = mongoose.model("sessions", sessionSchema);