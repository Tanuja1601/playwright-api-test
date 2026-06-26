import type { ApiClient } from '../api/apiClient';
import { routes } from '../api/routes';
import { env } from '../config/env';
import type {
  AuthResponse,
  BookingResponse,
  BookingRequest,
  CreateBookingResponse,
  FailedAuthResponse,
} from '../types/booking';
import {
  authResponseSchema,
  bookingResponseSchema,
  createBookingResponseSchema,
  failedAuthResponseSchema,
} from '../validation/booking-schemas';

export class BookingService {
  constructor(private readonly client: ApiClient) {}

  async createToken(): Promise<string> {
    const response = await this.client.post(routes.auth, {
      username: env.username,
      password: env.password,
    });

    const body = authResponseSchema.parse(await response.json()) as AuthResponse;
    return body.token;
  }

  createTokenWithCredentials(username: string, password: string) {
    return this.client.post(routes.auth, {
      username,
      password,
    });
  }

  createBooking(payload: BookingRequest) {
    return this.client.post(routes.bookings, payload);
  }

  getBooking(bookingId: number) {
    return this.client.get(`${routes.bookings}/${bookingId}`);
  }

  updateBooking(bookingId: number, payload: BookingRequest, token: string) {
    return this.client.put(`${routes.bookings}/${bookingId}`, payload, {
      Cookie: `token=${token}`,
    });
  }

  deleteBooking(bookingId: number, token: string) {
    return this.client.delete(`${routes.bookings}/${bookingId}`, {
      Cookie: `token=${token}`,
    });
  }

  async parseCreateBooking(response: Awaited<ReturnType<BookingService['createBooking']>>) {
    return createBookingResponseSchema.parse(await response.json()) as CreateBookingResponse;
  }

  async parseBooking(response: Awaited<ReturnType<BookingService['getBooking']>>) {
    return bookingResponseSchema.parse(await response.json()) as BookingResponse;
  }

  async parseUpdatedBooking(response: Awaited<ReturnType<BookingService['updateBooking']>>) {
    return bookingResponseSchema.parse(await response.json()) as BookingResponse;
  }

  async parseFailedAuth(
    response: Awaited<ReturnType<BookingService['createTokenWithCredentials']>>
  ) {
    return failedAuthResponseSchema.parse(await response.json()) as FailedAuthResponse;
  }
}
