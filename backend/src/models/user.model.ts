import mongoose from "mongoose";
import type { User } from "../../types/User";
const userSchema = new mongoose.Schema<User>({
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim: true,
    },
    password : {
        type : String,
        required : true,
        select : false
    },
    username : {
        type : String,
        required : true,
        trim : true,
        lowercase : true,
        unique : true,
        index : true,
    },
    fullName : {
        type : String,
        required : true,
        minLength : 2
    }
},
{timestamps : true}
)
export const userModel = mongoose.model("users", userSchema);