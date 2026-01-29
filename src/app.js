import express from "express";
const app = express();
import cors from "cors";
// basic configurations
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(
  cors({
    origin: process.env.CORS,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

import healthCheckrouter from "./routes/healthcheck.routes.js";

app.use("/api/v1/healthcheck", healthCheckrouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
