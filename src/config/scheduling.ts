// Clio Grow booking links. Copy them from Clio Grow:
// Settings > Calendar & appointments > Copy link.
// Only `firm` is required. Any blank link falls back to the firm booking page.
const CLIO_BOOKING_LINKS = {
  firm: "https://woodlandslaw.cliogrow.com/book",
  gwendolynRees: "",
  bryanHolman: "",
  personalInjury: "",
  insurance: "",
};

export type BookingCalendar = keyof typeof CLIO_BOOKING_LINKS;

export const getBookingUrl = (calendar: BookingCalendar = "firm") =>
  CLIO_BOOKING_LINKS[calendar] || CLIO_BOOKING_LINKS.firm;
