import { streetAddress } from "@/data/office";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, Clock, MapPin, Phone } from "lucide-react";
import { Helmet } from "react-helmet-async";
import GoogleMap from "../components/GoogleMap";
const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <div className="pt-20">
      <Helmet>
        <title>About Woodlands Law</title>
        <meta name="description" content="Woodlands Law represents individuals, families, and businesses across Texas in litigation, insurance disputes, business planning, and estate planning." />
      </Helmet>
      {/* Page Header */}
      <div className="relative bg-law-purple py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl text-white font-serif font-semibold mb-2">
            About Woodlands Law
          </h1>
          <div className="gold-underline"></div>
          <p className="text-white/80 max-w-3xl mt-6">
            Protecting What Matters. Advocating When It Counts. Planning for the Future.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <p className="text-gray-600 mb-6 text-justify">
                Woodlands Law represents individuals, families, and businesses throughout Texas. Our attorneys handle lawsuits, insurance disputes, business planning, and estate planning from our office in The Woodlands. You work directly with your attorney.
              </p>
              <h2 className="text-2xl font-serif text-law-purple mb-4">Who We Are</h2>
              <p className="text-gray-600 mb-6 text-justify">
                Some clients come to us with a dispute already underway. Others want documents that will keep one from starting. We do both kinds of work, and we tell clients plainly what the law allows and what it will take to pursue it.
              </p>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4"><img src="/2027/gwendolyn-rees-portrait.webp" alt="Gwendolyn A. Rees, managing attorney" width="600" height="800" loading="lazy" className="rounded-sm w-full h-auto" /><img src="/2027/bryan-holman-portrait.webp" alt="Bryan C. Holman, attorney" width="600" height="800" loading="lazy" className="rounded-sm w-full h-auto" /></div>
            </div>
          </div>
          
          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">Litigation</h2>
            <p className="text-gray-600 mb-6 text-justify">
              We represent injured people, policyholders, consumers, and businesses in civil disputes. We start with the documents and the evidence, then explain what they support. Our attorneys handle matters including:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Insurance litigation and bad faith claims</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Personal injury and catastrophic accidents</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Deceptive Trade Practices Act (DTPA) violations</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Business and contract disputes</span>
              </li>
            </ul>
            <p className="text-gray-600">
              We prepare each case as though it may be tried.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">Business Planning</h2>
            <p className="text-gray-600 mb-6 text-justify">
              Every business needs documents that say who owns what, who decides, and what happens when an owner leaves. Woodlands Law works with entrepreneurs, business owners, and investors to form companies and draft the agreements that run them. Our services include:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Business formation and entity selection</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Contract drafting and negotiation</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Succession and exit planning</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Risk management and asset protection strategies</span>
              </li>
            </ul>
            <p className="text-gray-600">
              We review those agreements again when owners join, leave, or sell.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">Estate Planning and Probate</h2>
            <p className="text-gray-600 mb-6">
              An estate plan decides who receives what you own and who makes decisions if you cannot. We prepare estate plans and handle probate for Texas families, including parents of young children, retirees, and business owners. Our services include:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Wills, revocable and irrevocable trusts</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Probate and estate administration</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Asset protection and tax-efficient strategies</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Powers of attorney and advanced healthcare directives</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Special needs and elder care planning</span>
              </li>
            </ul>
            <p className="text-gray-600">
              We ask about your family, your property, and your goals before we draft anything.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">How the Work Fits Together</h2>
            <p className="text-gray-600 text-justify">
              Our attorneys handle litigation, insurance disputes, business law, and estate matters. We have seen how vague contracts and incomplete estate plans end up in court, and we draft with those disputes in mind.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">Our Commitment to Clients</h2>
            <p className="text-gray-600 mb-6">
              When you hire Woodlands Law, you can expect us to focus on:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Providing honest, straightforward guidance</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Listening carefully to your goals and concerns</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Explaining your options in clear, plain language</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Offering practical, cost-effective legal strategies</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-law-gold mr-2 flex-shrink-0" />
                <span>Building lasting relationships based on trust and respect</span>
              </li>
            </ul>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-serif text-law-purple mb-4">Let's Protect What Matters Most</h2>
            <p className="text-gray-600 mb-8">
              Contact us to schedule a consultation about a legal dispute, an estate plan, or your business.
            </p>
            <Link to="/contact" className="bg-law-purple hover:bg-law-purple-light text-white font-medium py-3 px-8 rounded transition-colors inline-block">
              Request a Consultation
            </Link>
          </div>
          
          {/* Contact Information with Map */}
          <div className="mt-20 border-t pt-16">
            <h2 className="text-3xl font-serif text-law-purple mb-8 text-center">Visit Our Office</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <GoogleMap />
              </div>
              
              <div className="bg-law-gray-light p-8 rounded-lg">
                <div className="mb-6">
                  <h3 className="text-xl font-serif text-law-purple mb-3">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-law-gold mr-3 mt-1" />
                      <div>
                        <p className="font-medium">Office Address</p>
                        <p className="text-gray-600">{streetAddress}</p>
                        <p className="text-gray-600">The Woodlands, TX 77380</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-law-gold mr-3 mt-1" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-gray-600">(832) 626-0116</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Clock className="h-5 w-5 text-law-gold mr-3 mt-1" />
                      <div>
                        <p className="font-medium">Office Hours</p>
                        <p className="text-gray-600">Monday - Friday: 8:30 AM - 5:00 PM</p>
                        <p className="text-gray-600">Additional hours by appointment</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Link to="/schedule" className="btn-gold-metallic py-3 px-6 rounded block text-center w-full">
                  Request a Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default AboutPage;