import {z} from "zod";

export const signInValidation = z.object({
    email:z.string().email(),
    passord:z.string().min(6)
})