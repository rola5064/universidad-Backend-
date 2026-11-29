import { z } from "zod";

export const predictionSchema = z.object({
  input: z.record(z.string(), z.unknown()),
});