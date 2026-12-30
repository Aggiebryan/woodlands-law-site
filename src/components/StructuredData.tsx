import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { attorneys } from "./AttorneyGrid";
import { practices } from "./PracticeDirectory";
import { streetAddress } from "@/data/office";

export const origin = "https://woodlands.law";
export const description = "Woodlands Law attorneys in The Woodlands, Texas, handle insurance claims, consumer and contract disputes, personal injury, estate planning and business formation.";
export const personId = (id: string) => `${origin}/team/${id}/#person`;
const firm = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": origin + "/#firm",
  name: "Woodlands Law",
  legalName: "The Woodlands Law Firm, PLLC",
  url: origin + "/",
  description,
  slogan: "Rooted in Justice",
  logo: origin + "/2027/woodlands-law-metallic.webp",
  image: origin + "/2027/office-exterior.webp",
  telephone: "+18326260116",
  email: "admin@woodlands.law",
  address: {
    "@type": "PostalAddress", streetAddress, addressLocality: "The Woodlands",
    addressRegion: "TX", postalCode: "77380", addressCountry: "US",
  },
  areaServed: ["The Woodlands", "Greater Houston", "Montgomery County", "Harris County", "Texas"],
  sameAs: ["https://www.facebook.com/woodlandslaw/", "https://www.instagram.com/woodlandslaw/", "https://linkedin.com/company/woodlandslaw"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30", closes: "17:00",
  },
};

const homepageFirm = {
  ...firm,
  employee: attorneys.map(({ name, role, path, image }) => ({
    "@type": "Person", "@id": personId(path.slice(6)), name, jobTitle: role, url: origin + path + "/", image: origin + image,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Practice Areas",
    itemListElement: practices.map(({ name, slug }) => ({
      "@type": "Offer", itemOffered: { "@type": "Service", name, url: origin + "/practice-areas/" + slug + "/" },
    })),
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: firm.name,
  url: firm.url,
  publisher: { "@id": firm["@id"] },
};

export default function StructuredData() {
  const home = useLocation().pathname === "/";
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(home ? homepageFirm : firm)}</script>
      <script type="application/ld+json">{JSON.stringify(website)}</script>
    </Helmet>
  );
}
