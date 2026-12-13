import z from "zod";
export const loginSchema = z.object({
    email: z.email('Enter a valid email'),
    password: z.string().min(15, 'Password must be at least 15 characters').max(50, 'Password cannot exceed 50 characters'),
})