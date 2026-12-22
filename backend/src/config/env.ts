
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(5000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  FRONTEND_URL: z
    .string()
    .url()
    .default("http://localhost:3000"),

  SUPABASE_URL: z.string().default(""),

  SUPABASE_SERVICE_ROLE_KEY: z.string().default(""),

  GEMINI_API_KEY: z.string().default(""),

  GEMINI_MODEL: z.string().default(""),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error(
    "Invalid environment configuration:",
    result.error.flatten().fieldErrors
  );

  throw new Error("Environment validation failed");
}

export const env = result.data;
