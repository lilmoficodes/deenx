import mongoose, {model, Model, Schema } from "mongoose";
export interface DraftSignup {
  email: string;
  fullName: string;
  username: string;
  passwordHash: string;
  expiresAt: Date;
}
const draftSignupSchema = new Schema<DraftSignup>({
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
    },
    fullName : {
        type : String,
        required : true,
    },
    passwordHash : {
        type : String,
        required : true,
        select : false,
    },
    username : {
        type : String,
        required : true,
        trim : true,
        unique : true,
    },
}, {timestamps : true, collection : "draftSignups"});
export const draftSignupModel : Model<DraftSignup> = mongoose.models.DraftSignups as Model<DraftSignup> || model<DraftSignup>("DraftSignups", draftSignupSchema);