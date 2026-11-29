import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.port, () => {
  console.log("====================================");
  console.log(" ML Analytics API");
  console.log(` Servidor: http://localhost:${env.port}`);
  console.log(` Entorno: ${env.nodeEnv}`);
  console.log("====================================");
});