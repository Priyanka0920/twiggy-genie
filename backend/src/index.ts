
import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(
  env.PORT,
  "0.0.0.0",
  () => {
    console.log("");
    console.log("======================================");
    console.log("       TWIGGY GENIE API SERVER");
    console.log("======================================");
    console.log("Status      : Running");
    console.log(`Port        : ${env.PORT}`);
    console.log(`Environment : ${env.NODE_ENV}`);
    console.log(`API URL     : http://localhost:${env.PORT}`);
    console.log(`Health      : http://localhost:${env.PORT}/api/health`);
    console.log("======================================");
    console.log("");
  }
);

function shutdown(signal: string) {
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    console.log("Server closed successfully.");
    process.exit(0);
  });

  setTimeout(() => {
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
