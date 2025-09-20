import { z } from 'zod'

export const usernameValidation = z
    .string()
    .min(3, "username must be atleast 3 characters long")
    .max(20, "Username must be smaller than 20 characters")
    .regex(/^[a-zA-Z0-9]+$/, "username must not contain any special characters");

export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({ message: "Invalid Email Address" }),
    password: z.string().min(6, { message: "Password must be atleadt characters long" })
})