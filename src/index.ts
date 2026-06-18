import fastify from "fastify";
import { Routes } from "./routes/route.js";
import cors from "@fastify/cors";

const app = fastify({
  logger: true,
});

app.register(cors, {
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
});

app.register(Routes, { prefix: "/api" });

app.listen({ port: Number(process.env.PORT) || 3000 }, () => {
  console.log("Server running on port " + (Number(process.env.PORT) || 3000));
});
