import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.string().transform((val) => {
    const parsed = Number(val);
    if (Number.isNaN(parsed)) {
      throw new Error("PORT must be a valid number");
    }
    return parsed;
  }),
  CLIENT_URL: z.string({ error: "CLIENT_URL is required" }),

  //   JWT_SECRET: z
  //     .string({
  //       error: "JWT_SECRET is required",
  //     })
  //     .min(10, "JWT_SECRET must be at least 10 characters"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:");

  for (const issue of parsedEnv.error.issues) {
    console.error(`- ${issue.path.join(".")}: ${issue.message}`);
  }

  process.exit(1);
}

export const env = parsedEnv.data;

export type Env = z.infer<typeof envSchema>;
