
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import AttorneyCarousel from "@/components/AttorneyCarousel";

const OurTeamPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return <div className="pt-20">
      <Helmet>
        <title>Our Attorneys & Legal Staff | Woodlands Law</title>
        <meta name="description" content="Meet the experienced attorneys and legal team at Woodlands Law. We serve clients throughout The Woodlands, Conroe, Spring, and the greater Houston area." />
      </Helmet>
      {/* Page Header */}
      <div className="relative bg-law-purple py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl text-white font-serif font-semibold mb-2">
            Our Team
          </h1>
          <div className="gold-underline"></div>
        </div>
      </div>

      <AttorneyCarousel />
      <section className="wl-panel" aria-labelledby="staff-heading">
        <div className="wl-wrap">
          <h2 id="staff-heading">Legal Staff</h2>
          <div className="wl-profiles">
            <article>
              <img src="/Courtneyblack background.webp" alt="Courtney Fields" loading="lazy" width="600" height="800" />
              <div>
                <p className="wl-role">Legal Assistant</p>
                <h3>Courtney Fields</h3>
                <p>Courtney Fields is a skilled legal assistant with excellent organizational abilities and client communication skills. She manages case documentation, coordinates schedules, and ensures the office runs smoothly.</p>
                <Link to="/team/courtney-fields" className="wl-link" aria-label="View profile of Courtney Fields">View profile</Link>
              </div>
            </article>
            <article>
              <img src="/images/22e7fa10-9dd9-40c8-afa7-eee7672da620.png" alt="Julie Dunlap" loading="lazy" width="600" height="800" />
              <div>
                <p className="wl-role">Office Manager</p>
                <h3>Julie Dunlap</h3>
                <p>Julie Dunlap brings diverse professional experience as a former Certified Real Estate Appraiser and small business owner. Her dedication to community service and organizational skills make her an invaluable part of our team.</p>
                <Link to="/team/julie-dunlap" className="wl-link" aria-label="View profile of Julie Dunlap">View profile</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-law-gray-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif text-law-purple mb-4">
            Experienced Legal Representation
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-8">
            Our attorneys bring decades of combined experience across multiple practice areas, 
            offering the skill and sophistication of larger firms with the personalized attention 
            and accessibility of a local practice.
          </p>
          <Link to="/schedule" className="bg-law-purple hover:bg-law-purple-light text-white font-medium py-3 px-8 rounded transition-colors inline-block">
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>;
};
export default OurTeamPage;
