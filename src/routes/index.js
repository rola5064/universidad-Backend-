import { Router } from "express";
import healthRoutes from "./health.routes.js";
import predictionRoutes from "./prediction.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/predict", predictionRoutes);

export default router;