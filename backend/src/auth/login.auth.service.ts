import argon2 from "argon2";
import { userModel } from "../models/user.model"
import { ARGON2SECRET } from "../env.provider";

type LoginParams = {
    email : string,
    password : string,
}
export const verifyLoginCredentials = async ({email, password} : LoginParams) =>{
const user = await userModel.findOne({
    email : email.trim().toLowerCase(),
}).select("+password").lean();
if(!user){
    console.log("LOGIN: User not found");
    return null;
}
console.log("LOGIN: User found");
const isPasswordValid = await argon2.verify(user.password, password, {
    secret  : Buffer.from(ARGON2SECRET),
});
console.log("LOGIN: Password valid:", isPasswordValid);
console.log("LOGIN: Passkeys count:", user.passkeys?.length ?? 0);
if(!isPasswordValid || !user.passkeys.length) return null;
return {
    userId : user.userId,
    passkeys : user.passkeys,
}
}