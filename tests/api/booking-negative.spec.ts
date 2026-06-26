import { buildUpdatedBookingPayload } from '../../src/data/booking-data';
import { expect, test } from '../../src/fixtures/api-fixture';

test.describe('Booking negative scenarios @negative', () => {
  test('returns not found for a booking id that does not exist @negative', async ({
    bookingService,
  }) => {
    const response = await bookingService.getBooking(99999999);

    expect(response.status()).toBe(404);
  });

  test('rejects an update when the token is invalid @negative', async ({ bookingService }) => {
    const response = await bookingService.updateBooking(
      1,
      buildUpdatedBookingPayload(),
      'invalid-token'
    );

    expect(response.status()).toBe(403);
  });

  test('returns a structured bad-credentials response @negative', async ({ bookingService }) => {
    const response = await bookingService.createTokenWithCredentials(
      'invalid-user',
      'invalid-pass'
    );

    expect(response.status()).toBe(200);

    const body = await bookingService.parseFailedAuth(response);
    expect(body.reason).toContain('Bad credentials');
  });
});
