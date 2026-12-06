import { z } from 'zod'
export const signupSchema = z.object({
  fullName: z.string().trim().min(2, 'Name is too short'),
  username: z
    .string()
    .trim()
    .min(4, 'Username must be at least 4 characters')
    .max(20, 'Username cannot exceed 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers and underscores allowed'),
  email: z.string().trim().email('Enter a valid email'),
  password: z
    .string()
    .min(15, 'Password must be at least 15 characters')
    .max(50, 'Password cannot exceed 50 characters'),
})

export type SignupValues = z.infer<typeof signupSchema>