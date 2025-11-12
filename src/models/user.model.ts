import mongoose, { Schema, Document ,Model} from "mongoose";

export interface Message extends Document {
    content: string;
    sentAt: Date;
}

export const messageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true
    },
    sentAt: {
        type: Date,
        required: true,
        default: Date.now
    }

}, { timestamps: true })

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    acceptMessage: boolean;
    messages: Message[];
}
export const userSchema: Schema<User> = new Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"],
            unique: true,
            minlength: [3, "Username must be at least 3 characters long"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            match: [
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                "Email is not valid",
            ],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        verifyCode: {
            type: String,
            required: false,
        },
        verifyCodeExpiry: {
            type: Date,
            required: false,
        },
        acceptMessage: {
            type: Boolean,
            default: false
        },
        messages: [
            messageSchema
        ]
    }, { timestamps: true })


const UserModel = (mongoose.models.User as Model<User>) ||
 mongoose.model<User>("User", userSchema) ;
 export default UserModel;