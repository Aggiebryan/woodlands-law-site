import { officeQuery, streetAddress } from "@/data/office";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function ContactPanel({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="contact" className="wl-panel wl-contact" aria-labelledby="contact-heading">
      <div className="wl-wrap">
        <p className="wl-label">Contact</p>
        <Heading id="contact-heading">Serving The Woodlands<br />and Greater Houston</Heading>
        <address>
          <a href={`https://www.google.com/maps/search/?api=1&query=${officeQuery}`} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden="true" />{streetAddress}<br />The Woodlands, TX 77380
          </a>
          <a href="tel:+18326260116"><Phone aria-hidden="true" />(832) 626-0116</a>
          <a href="mailto:admin@woodlands.law"><Mail aria-hidden="true" />admin@woodlands.law</a>
        </address>
        <Link className="wl-cta" to="/schedule">Request a consultation</Link>
        <p className="wl-note">There’s no charge to submit an inquiry. Consultation fees vary by matter.</p>
      </div>
    </section>
  );
}
