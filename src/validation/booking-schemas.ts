import { z } from 'zod';

export const bookingDatesSchema = z.object({
  checkin: z.string(),
  checkout: z.string(),
});

export const bookingResponseSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: bookingDatesSchema,
  additionalneeds: z.string(),
});

export const createBookingResponseSchema = z.object({
  bookingid: z.number(),
  booking: bookingResponseSchema,
});

export const authResponseSchema = z.object({
  token: z.string().min(1),
});

export const failedAuthResponseSchema = z.object({
  reason: z.string().min(1),
});
