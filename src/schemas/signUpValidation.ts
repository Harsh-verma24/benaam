import {z} from "zod";

export const usernameValidation = z.string()
.min(3,"username must be atleast 3 character long")
.max(10,"username is not longer than 10 characters")
.regex(/^[a-zA-Z0-9._]{3,20}$/
,"username must not contain any specail character")


export const signUpValidation = z.object(
    {
        username:usernameValidation,
        email:z.string().email({message:"email should be valid"}),
        password:z.string().min(6)
    }
)