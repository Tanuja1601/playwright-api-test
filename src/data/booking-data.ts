import type { BookingRequest } from '../types/booking';

export function buildBookingPayload(): BookingRequest {
  const suffix = Date.now();

  return {
    firstname: `Tanuja-${suffix}`,
    lastname: 'Tester',
    totalprice: 149,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-07-01',
      checkout: '2026-07-10',
    },
    additionalneeds: 'Breakfast',
  };
}

export function buildUpdatedBookingPayload(): BookingRequest {
  return {
    firstname: 'Tanuja-Updated',
    lastname: 'Automation',
    totalprice: 199,
    depositpaid: false,
    bookingdates: {
      checkin: '2026-08-01',
      checkout: '2026-08-12',
    },
    additionalneeds: 'Late checkout',
  };
}
