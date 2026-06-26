import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  BASE_URL: z.string().trim().min(1).url().default('https://restful-booker.herokuapp.com'),
  API_USERNAME: z.string().trim().min(1).default('admin'),
  API_PASSWORD: z.string().trim().min(1).default('password123'),
  AUTH_PATH: z.string().trim().min(1).default('/auth'),
  BOOKINGS_PATH: z.string().trim().min(1).default('/booking'),
  PING_PATH: z.string().trim().min(1).default('/ping'),
  PLAYWRIGHT_HEADLESS: z
    .enum(['true', 'false', '1', '0', ''])
    .default('true')
    .transform((value) => value === 'true' || value === '1'),
});

const normalizePath = (value: string) => (value.startsWith('/') ? value : `/${value}`);

const parsedEnv = envSchema.safeParse({
  ...process.env,
  BASE_URL: process.env.BASE_URL ?? process.env.PLAYWRIGHT_BASE_URL,
});

if (!parsedEnv.success) {
  const validationErrors = Object.entries(parsedEnv.error.flatten().fieldErrors)
    .map(([field, errors]) => `${field}: ${errors?.join(', ')}`)
    .join('\n');

  throw new Error(`Invalid environment configuration:\n${validationErrors}`);
}

export const env = {
  baseUrl: parsedEnv.data.BASE_URL.replace(/\/$/, ''),
  username: parsedEnv.data.API_USERNAME,
  password: parsedEnv.data.API_PASSWORD,
  authPath: normalizePath(parsedEnv.data.AUTH_PATH),
  bookingsPath: normalizePath(parsedEnv.data.BOOKINGS_PATH),
  pingPath: normalizePath(parsedEnv.data.PING_PATH),
  headless: parsedEnv.data.PLAYWRIGHT_HEADLESS,
};
