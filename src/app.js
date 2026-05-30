import express from "express";
import cors from "cors";
import CookieParser from "cookieparser";
import { config } from "./conf/conf.js";

const app = express();
app.use(
  cors({
    origin: config.Cors_Origin,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }),
);

app.use(
  express.json({
    limit: "20kb",
  }),
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "20kb",
  }),
);

app.use(express.static("public"));
app.use(CookieParser());

app.get("/api/v1/message", (req, res) => {
  res.json({ message: "hello from sys" });
});

export default app;
