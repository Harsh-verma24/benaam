import {z} from "zod";

export const messageValidation = z.object({
    content:z.string().min(5).max(300)
})