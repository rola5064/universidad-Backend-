import { env } from "../config/env.js";

export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "API ML Analytics funcionando correctamente",
    version: "1.0.0",
    environment: env.nodeEnv,
    modelConfigured: Boolean(env.modelApiUrl),
    timestamp: new Date().toISOString(),
  });
};