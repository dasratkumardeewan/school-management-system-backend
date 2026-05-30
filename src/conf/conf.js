import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

if (!process.env.PORT) {
  throw new Error("PORT is not defined in environment variables");
}

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

if (!process.env.CORS_ORIGIN) {
  throw new Error("CORS_ORIGIN is not defined in environment variables");
}

if (!process.env.ACCESS_TOKEN_SECRET) {
  throw new Error(
    "ACCESS_TOKEN_SECRET is not defined in environment variables",
  );
}

if (!process.env.ACCESS_TOKEN_EXPIRY) {
  throw new Error(
    "ACCESS_TOKEN_EXPIRY is not defined in environment variables",
  );
}

if (!process.env.REFRESH_TOKEN_SECRET) {
  throw new Error(
    "REFRESH_TOKEN_SECRET is not defined in environment variables",
  );
}

if (!process.env.REFRESH_TOKEN_EXPIRY) {
  throw new Error(
    "REFRESH_TOKEN_EXPIRY is not defined in environment variables",
  );
}

export const config = {
  PORT: process.env.PORT,
  MongoDB_URI: process.env.MONGODB_URI,
  Cors_Origin: process.env.CORS_ORIGIN,

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY,

  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY,
};
