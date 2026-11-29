import { generatePrediction } from "../services/prediction.service.js";
import { predictionSchema } from "../validators/prediction.validator.js";

export const predict = async (req, res, next) => {
  try {
    const validation = predictionSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Datos de entrada inválidos",
        errors: validation.error.issues,
      });
    }

    const result = await generatePrediction(
      validation.data.input
    );

    return res.status(200).json({
      success: true,
      message: "Predicción realizada correctamente",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};