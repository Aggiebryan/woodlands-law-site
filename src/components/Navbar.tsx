
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const practiceAreas = [
    { title: "Insurance Litigation", path: "/practice-areas/insurance-litigation" },
    { title: "Personal Injury", path: "/practice-areas/personal-injury" },
    { title: "Civil Litigation", path: "/practice-areas/civil-litigation" },
    { title: "Deceptive Trade Practices Act", path: "/practice-areas/deceptive-trade-practices-act" },
    { title: "Business Planning", path: "/practice-areas/business-planning" },
    { title: "Estate Planning", path: "/practice-areas/estate-planning" }
  ];

  const legalTools = [
    { title: "Texas Civil Law Time Limits", path: "/legal-tools/texas-civil-time-limits" },
  ];

  return (
    <nav className="site-header bg-law-purple py-2 fixed w-full z-50 shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center shrink-0" aria-label="Woodlands Law home">
          <img
            src="/images/woodlands-law-horizontal.svg"
            alt="Woodlands Law"
            width={2400}
            height={600}
            className="h-14 w-56 sm:h-20 sm:w-80 lg:w-60 xl:w-80 object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex flex-wrap justify-end gap-y-2 items-center">
          <div className="flex space-x-3 xl:space-x-5 mr-3 xl:mr-5 text-sm">
            <NavLink to="/" label="Home" />
            <NavLink to="/our-team" label="Our Team" />
            <a href="/#planning-counsel" className="text-law-white hover:text-law-gold font-medium">Planning &amp; Counsel</a>

            {/* Services Dropdown */}
            <NavigationMenu className="z-50">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm text-law-white hover:text-law-gold transition-colors font-medium bg-transparent hover:bg-transparent focus:bg-transparent p-0 h-auto">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-md shadow-lg p-2 min-w-[220px]">
                    <div className="grid gap-1">
                      <Link
                        to="/services"
                        className="block px-4 py-2 text-law-purple hover:text-law-gold hover:bg-gray-50 transition-colors font-medium rounded-md"
                      >
                        All Services
                      </Link>
                      <hr className="my-1" />
                      {practiceAreas.map((area) => (
                        <Link
                          key={area.path}
                          to={area.path}
                          className="block px-4 py-2 text-law-purple hover:text-law-gold hover:bg-gray-50 transition-colors font-medium rounded-md"
                        >
                          {area.title}
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Legal Tools Dropdown */}
            <NavigationMenu className="z-50">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm text-law-white hover:text-law-gold transition-colors font-medium bg-transparent hover:bg-transparent focus:bg-transparent p-0 h-auto">
                    Legal Tools
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-white rounded-md shadow-lg p-2 min-w-[250px]">
                    <div className="grid gap-1">
                      {legalTools.map((tool) => (
                        <Link
                          key={tool.path}
                          to={tool.path}
                          className="block px-4 py-2 text-law-purple hover:text-law-gold hover:bg-gray-50 transition-colors font-medium rounded-md"
                        >
                          {tool.title}
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <NavLink to="/news-events" label="News & Events" />
            <NavLink to="/about" label="About Us" />
          </div>

          <Link
            to="/schedule"
            className="btn-gold-metallic py-2 px-4 rounded inline-block"
          >
            Request a Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-law-white"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 right-0 shadow-md max-h-[calc(100dvh-72px)] sm:max-h-[calc(100dvh-96px)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <MobileNavLink to="/" label="Home" onClick={toggleMenu} />
            <MobileNavLink to="/our-team" label="Our Team" onClick={toggleMenu} />
            <a href="/#planning-counsel" onClick={toggleMenu} className="text-law-purple font-medium">Planning &amp; Counsel</a>
            <MobileNavLink to="/services" label="Services" onClick={toggleMenu} />

            {/* Mobile Practice Areas Submenu */}
            <div className="ml-4 flex flex-col space-y-2">
              {practiceAreas.map((area) => (
                <MobileNavLink
                  key={area.path}
                  to={area.path}
                  label={area.title}
                  onClick={toggleMenu}
                />
              ))}
            </div>

            <MobileNavLink to="/legal-tools/texas-civil-time-limits" label="Legal Tools" onClick={toggleMenu} />
            <div className="ml-4 flex flex-col space-y-2">
              {legalTools.map((tool) => (
                <MobileNavLink
                  key={tool.path}
                  to={tool.path}
                  label={tool.title}
                  onClick={toggleMenu}
                />
              ))}
            </div>
            <MobileNavLink to="/news-events" label="News & Events" onClick={toggleMenu} />
            <MobileNavLink to="/about" label="About Us" onClick={toggleMenu} />
            <Link
              to="/schedule"
              className="btn-gold-metallic py-2 px-4 rounded inline-block text-center"
              onClick={toggleMenu}
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

interface NavLinkProps {
  to: string;
  label: string;
}

const NavLink = ({ to, label }: NavLinkProps) => (
  <Link
    to={to}
    className="text-law-white hover:text-law-gold transition-colors font-medium"
  >
    {label}
  </Link>
);

interface MobileNavLinkProps extends NavLinkProps {
  onClick: () => void;
}

const MobileNavLink = ({ to, label, onClick }: MobileNavLinkProps) => (
  <Link
    to={to}
    className="text-law-purple hover:text-law-gold transition-colors py-2 block font-medium"
    onClick={onClick}
  >
    {label}
  </Link>
);

export default Navbar;

