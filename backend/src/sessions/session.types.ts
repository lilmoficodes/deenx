export type CreateSessionParams = {
    userId: string,
    device: {
        userAgent: string,
        ip: string,
        fingerprint: string,
    }
};