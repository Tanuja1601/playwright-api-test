import { buildBookingPayload, buildUpdatedBookingPayload } from '../../src/data/booking-data';
import { expect, test } from '../../src/fixtures/api-fixture';

test.describe('Booking lifecycle @regression', () => {
  test('creates, reads, updates, and deletes a booking with schema validation @regression', async ({
    bookingService,
  }) => {
    const createPayload = buildBookingPayload();
    const createResponse = await bookingService.createBooking(createPayload);

    expect(createResponse.ok()).toBeTruthy();
    expect(createResponse.status()).toBe(200);

    const createdBooking = await bookingService.parseCreateBooking(createResponse);
    expect(createdBooking.booking.firstname).toBe(createPayload.firstname);
    expect(createdBooking.booking.additionalneeds).toBe(createPayload.additionalneeds);

    const fetchResponse = await bookingService.getBooking(createdBooking.bookingid);
    expect(fetchResponse.ok()).toBeTruthy();

    const fetchedBooking = await bookingService.parseBooking(fetchResponse);
    expect(fetchedBooking.lastname).toBe(createPayload.lastname);

    const token = await bookingService.createToken();
    expect(token).toBeTruthy();

    const updatePayload = buildUpdatedBookingPayload();
    const updateResponse = await bookingService.updateBooking(
      createdBooking.bookingid,
      updatePayload,
      token
    );

    expect(updateResponse.ok()).toBeTruthy();
    expect(updateResponse.status()).toBe(200);

    const updatedBooking = await bookingService.parseUpdatedBooking(updateResponse);
    expect(updatedBooking.firstname).toBe(updatePayload.firstname);
    expect(updatedBooking.totalprice).toBe(updatePayload.totalprice);

    const deleteResponse = await bookingService.deleteBooking(createdBooking.bookingid, token);
    expect(deleteResponse.status()).toBe(201);
  });
});
