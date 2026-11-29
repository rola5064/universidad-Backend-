
import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import routes from "./routes/index.js";

import {
  notFound,
  errorHandler,
} from "./middlewares/error.middleware.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.frontendUrl,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));

const MODEL_API_URL = (
  process.env.MODEL_API_URL ||
  "https://universidad-modelo.onrender.com"
).replace(/\/+$/, "");

app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "ML Analytics API",
    version: "1.0.0",
    documentation: "/api/health",
  });
});

// Obtener características del modelo
app.get("/api/model/features", async (req, res) => {
  try {
    const response = await fetch(
      `${MODEL_API_URL}/features`
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(503).json({
      success: false,
      message: "No se pudo conectar con el modelo",
    });
  }
});

// Realizar predicciones con Machine Learning
app.post("/api/model/predict", async (req, res) => {
  try {
    const response = await fetch(
      `${MODEL_API_URL}/predict`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(503).json({
      success: false,
      message: "Error al conectar con el modelo de IA",
    });
  }
});

// Rutas existentes
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
