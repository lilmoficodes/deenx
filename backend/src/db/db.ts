import { MONGODB_DATABASE, MONGODB_URI } from "../env.provider";
import mongoose from "mongoose";
export const connectDb = async () => {
  try {
    if (!MONGODB_URI || !MONGODB_DATABASE) {
      throw new Error("MONGO URI & MONGO DATABASE IS MISSING");
    }
    else {
      await mongoose.connect(MONGODB_URI , {
        dbName : MONGODB_DATABASE,
      });
      console.log("Connection to database is successful");

    }

  } catch (error) {
    throw new Error(error as string)
  }
}