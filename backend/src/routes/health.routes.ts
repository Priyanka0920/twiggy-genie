
import { Router } from "express";
import { env } from "../config/env.js";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "Twiggy Genie API",
    version: "1.0.0",
    status: "healthy",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  });
});

export default router;
