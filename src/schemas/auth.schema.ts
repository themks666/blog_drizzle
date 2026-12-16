import z from "zod";

export const signUpSchema = z.object({
    username: z.string().min(3, "username must be atleast 3 characters long"),
    email: z.email("Please provide a valid email!"),
    password: z.string().min(6, 'Password should be minimum 6 characters l')
})
export const signInSchema = z.object({
    email: z.email("Please provide a valid email!"),
    password: z.string().min(6, 'Password should be minimum 6 characters l')
})