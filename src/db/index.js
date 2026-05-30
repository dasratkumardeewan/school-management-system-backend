import mongoose from "mongoose";
import { config } from "../conf/conf.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(`${config.MongoDB_URI}`, {
      dbName: "schoolManagementSystem",
    });
    console.log(
      `MongoDB Connected Successfully. On Host: `,
      connectionInstance.connection.host,
    );
  } catch (error) {
    process.exit(1);
    console.log(`MongoDB Connection Failed. ERROR: `, error?.message);
  }
};

export default connectDB;
