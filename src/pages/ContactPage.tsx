import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ContactPanel from "@/components/ContactPanel";

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Woodlands Law | The Woodlands, Texas</title>
        <meta name="description" content="Find our office in The Woodlands, call us or request a consultation. View appointment options and fees." />
        <link rel="canonical" href="https://woodlands.law/contact/" />
      </Helmet>
      <ContactPanel standalone />
      <section className="py-16 md:py-20" aria-labelledby="next-heading">
    <div className="container mx-auto px-4">
    <p className="eyebrow">A clear first step</p>
    <h2 id="next-heading" className="text-3xl md:text-4xl text-law-purple mb-9">What to expect when you contact us</h2>
    <ol className="grid md:grid-cols-3 gap-8 list-none">
      <li>
    <h3 className="text-2xl text-law-purple mb-3">Tell us about your matter</h3>
    <p>Submit the intake form at no charge, or call the office. Include any court dates, response deadlines, and the names of other parties.</p>
    </li>
      <li>
    <h3 className="text-2xl text-law-purple mb-3">Choose a consultation</h3>
    <p>After submitting the form, you can view available consultation appointments. A 15-minute phone consultation is $150. A 60-minute consultation is $350.</p>
    </li>
      <li>
    <h3 className="text-2xl text-law-purple mb-3">Discuss the next steps</h3>
    <p>We discuss the matter and whether the firm can assist. Representation begins only under a separate written agreement.</p>
    </li>
    </ol>
    <p className="mt-8 text-base">The $150 phone consultation fee is credited toward your retainer if you hire the firm. Qualifying personal-injury matters receive a free initial consultation.</p>
    <Link to="/schedule" className="btn-purple-metallic px-6 py-3 mt-6">Request a Consultation</Link>
    </div>
    </section>
    </>
  );
}
