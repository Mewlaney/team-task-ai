import mongoose from "mongoose";
import envConfig from "./env.config.js";

const connectDB = async () => {
  try {
    console.log("inside cdb")
    const conn = await mongoose.connect(envConfig.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

export default connectDB;