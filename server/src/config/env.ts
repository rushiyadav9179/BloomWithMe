import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string().min(20),
  NODE_ENV: z.enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().int().min(1).max(65535)
    .default(4000),
  HOST: z.string().default('127.0.0.1'),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5)
    .default(0),
  CLIENT_URL: z.url().default('http://localhost:5173'),
  CLIENT_PATH: z.string()
    .regex(/^\/(?!\/)[a-zA-Z0-9/_-]*$/)
    .default('/BloomWithMe/'),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('Invalid environment configuration:', result.error.issues);
  process.exit(1);
}

export const env = result.data;