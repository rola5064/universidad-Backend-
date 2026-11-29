import axios from "axios";
import { env } from "../config/env.js";

export const generatePrediction = async (input) => {
  if (!env.modelApiUrl) {
    const error = new Error(
      "El modelo de inteligencia artificial aún no está configurado"
    );

    error.statusCode = 503;
    throw error;
  }

  try {
    const response = await axios.post(
      env.modelApiUrl,
      { input },
      {
        timeout: 15000,
        headers: {
          "Content-Type": "application/json",
          ...(env.modelApiKey && {
            Authorization: `Bearer ${env.modelApiKey}`,
          }),
        },
      }
    );

    return response.data;
  } catch {
    const error = new Error(
      "No se pudo obtener una respuesta del modelo de IA"
    );

    error.statusCode = 502;
    throw error;
  }
};