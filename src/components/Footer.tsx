import { streetAddress } from "@/data/office";

import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="brand-footer bg-law-purple text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo and Description */}
          <div>
            <Link to="/" className="inline-flex items-center mb-4" aria-label="Woodlands Law home">
              <img src="/images/woodlands-law-stacked.svg" alt="Woodlands Law" width={2000} height={2200} className="h-40 w-auto max-w-full object-contain" />
            </Link>
            <div className="flex space-x-4 mt-4 mb-4">
              <a aria-label="facebook" href="https://www.facebook.com/woodlandslaw/" className="text-white hover:text-law-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a aria-label="x" href="https://x.com/woodlands_law/" className="text-white hover:text-law-gold transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
                  <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
                </svg>
              </a>
              <a aria-label="instagram" href="https://www.instagram.com/woodlandslaw/" className="text-white hover:text-law-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a aria-label="linkedin" href="https://linkedin.com/company/woodlandslaw" className="text-white hover:text-law-gold transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
            <p className="text-sm opacity-80">
              Dedicated to providing exceptional legal services with expertise in litigation, business planning, and estate matters.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Home</Link></li>
              <li><Link to="/our-team" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Our Team</Link></li>
              <li><Link to="/services" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Services</Link></li>
              <li><Link to="/news-events" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">News & Events</Link></li>
              <li><Link to="/resources" className="text-sm hover:underline">Legal Resources</Link></li>
              <li><Link to="/schedule" className="text-sm hover:underline">Request a Consultation</Link></li>
              <li><Link to="/about" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Practice Areas</h4>
            <ul className="space-y-2">
              <li><Link to="/practice-areas/insurance-litigation" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Insurance Litigation</Link></li>
              <li><Link to="/practice-areas/personal-injury" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Personal Injury</Link></li>
              <li><Link to="/practice-areas/civil-litigation" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Civil Litigation</Link></li>
              <li><Link to="/practice-areas/deceptive-trade-practices-act" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">DTPA Claims</Link></li>
              <li><Link to="/practice-areas/business-planning" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Business Planning</Link></li>
              <li><Link to="/practice-areas/estate-planning" className="text-sm opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">Estate Planning</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Contact Us</h4>
            <div className="space-y-3">
              <p className="flex items-start text-sm">
                <MapPin className="mr-2 h-5 w-5 text-law-gold flex-shrink-0" />
                <span className="opacity-80">{streetAddress}<br />The Woodlands, TX 77380</span>
              </p>
              <p className="flex items-center text-sm">
                <Phone className="mr-2 h-5 w-5 text-law-gold flex-shrink-0" />
                <span className="opacity-80">(832) 626-0116</span>
              </p>
              <p className="flex items-center text-sm">
                <Mail className="mr-2 h-5 w-5 text-law-gold flex-shrink-0" />
                <a href="mailto:admin@woodlands.law" className="opacity-80 hover:opacity-100 hover:text-law-gold transition-colors">admin@woodlands.law</a>
              </p>
            </div>
          </div>
        </div>

        {/* Additional Links and Copyright */}
        <div className="border-t border-white/10 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-70 mb-4 md:mb-0">
              &copy; {currentYear} Woodlands Law. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <Link to="/attorney-advertising" className="text-sm opacity-70 hover:opacity-100 hover:text-law-gold transition-colors">
                Attorney Advertising Notice
              </Link>
              <span className="opacity-70">|</span>
              <Link to="/privacy-policy" className="text-sm opacity-70 hover:opacity-100 hover:text-law-gold transition-colors">
                Privacy Policy
              </Link>
              <span className="opacity-70">|</span>
              <Link to="/terms-of-service" className="text-sm opacity-70 hover:opacity-100 hover:text-law-gold transition-colors">
                Terms of Service
              </Link>
              <span className="opacity-70">|</span>
              <Link 
                to="/sitemap" 
                className="text-sm opacity-70 hover:opacity-100 hover:text-law-gold transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
