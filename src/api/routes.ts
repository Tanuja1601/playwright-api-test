import { env } from '../config/env';

export const routes = {
  ping: env.pingPath,
  auth: env.authPath,
  bookings: env.bookingsPath,
} as const;
