import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl:
    process.env.FRONTEND_URL || "http://localhost:5173",
  modelApiUrl: process.env.MODEL_API_URL || "",
  modelApiKey: process.env.MODEL_API_KEY || "",
};