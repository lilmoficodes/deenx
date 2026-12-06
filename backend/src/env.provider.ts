import { configDotenv } from "dotenv";
configDotenv();
export const PORT : number= Number(process.env.PORT) as number;
export const BETTER_AUTH_SECRET=process.env.BETTER_AUTH_SECRET as string;
export const BETTER_AUTH_URL=process.env.BETTER_AUTH_URL as string;
export const MONGODB_URI=process.env.MONGODB_URI as string;
export const MONGODB_DATABASE=process.env.MONGODB_DATABASE as string;
export const CLIENT_URL=process.env.CLIENT_URL as string;
export const DEENX_COOKIE=process.env.DEENX_COOKIE as string;