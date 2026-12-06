import mongoose from "mongoose";
type User = {
    fullName : string,
    username : string,
    password : string,
    email : string,
}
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
    fullName : {
        type : String,
        required : true,
    }
},
{timestamps : true}
)
export const userModel = mongoose.model("users", userSchema);