import { request, test as base } from '@playwright/test';
import { ApiClient } from '../api/apiClient';
import { env } from '../config/env';
import { BookingService } from '../services/booking-service';

type ApiFixtures = {
  apiClient: ApiClient;
  bookingService: BookingService;
};

export const test = base.extend<ApiFixtures>({
  apiClient: async ({}, use) => {
    const context = await request.newContext({
      baseURL: env.baseUrl,
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });

    await use(new ApiClient(context, env.baseUrl));
    await context.dispose();
  },
  bookingService: async ({ apiClient }, use) => {
    await use(new BookingService(apiClient));
  },
});

export { expect } from '@playwright/test';
