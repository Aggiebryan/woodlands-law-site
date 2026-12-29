import { type BookingCalendar, getBookingUrl } from "@/config/scheduling";

interface ClioBookingProps {
  calendar?: BookingCalendar;
  matterType?: string;
}

// Clio Grow supports booking by link, so the appointment page opens in a new tab.
const ClioBooking = ({ calendar = "firm", matterType }: ClioBookingProps) => {
  const url = getBookingUrl(calendar);

  if (!url) {
    return (
      <p className="text-center text-foreground">
        To choose a consultation time, call{" "}
        <a href="tel:+18326260116" className="font-semibold text-law-purple underline">+1 (832) 626-0116</a>.
      </p>
    );
  }

  const trackOpen = () => {
    const w = window as Window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "consultation_booking_opened",
      booking_type: "consultation",
      matter_type: matterType || "unspecified",
    });
  };

  return (
    <div className="text-center">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackOpen}
        className="btn-gold-metallic py-3 px-8 rounded inline-block"
      >
        Choose an appointment time
      </a>
      <p className="mt-3 text-sm text-muted-foreground">Opens our Clio booking page in a new tab.</p>
    </div>
  );
};

export default ClioBooking;
