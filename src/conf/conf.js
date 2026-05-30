import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

if (!process.env.PORT) {
  throw Error("Port is not defined in environment variables");
}
if (!process.env.MONGODB_URI) {
  throw Error("MongoDB_URI is not defined in environment variables");
}
if (!process.env.CORS_ORIGIN) {
  throw Error("CORS_ORIGIN is not defined in environment variables");
}

export const config = {
  PORT: process.env.PORT,
  MongoDB_URI: process.env.MONGODB_URI,
  Cors_Origin: process.env.CORS_ORIGIN,
};
