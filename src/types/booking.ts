export type BookingDates = {
  checkin: string;
  checkout: string;
};

export type BookingRequest = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
};

export type BookingResponse = BookingRequest;

export type CreateBookingResponse = {
  bookingid: number;
  booking: BookingResponse;
};

export type AuthResponse = {
  token: string;
};

export type FailedAuthResponse = {
  reason: string;
};
