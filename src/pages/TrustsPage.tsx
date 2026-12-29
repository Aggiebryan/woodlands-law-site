
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const TrustsPage = () => {
  return (
    <div className="pt-20">
      <Helmet>
        <title>Texas Trust Lawyer | Revocable, Irrevocable & Special Needs Trusts</title>
        <meta name="description" content="Learn about the types of trusts available in Texas. Our attorneys help clients create revocable living trusts, irrevocable trusts, and special needs trusts to protect their assets." />
      </Helmet>
      {/* Hero Section */}
      <div className="bg-law-navy py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-white mb-6">Trust Services</h1>
            <div className="gold-underline mx-auto mb-6"></div>
            <p className="text-white/80 text-lg md:text-xl">
              Creating and administering trusts for Texas families.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-medium text-law-navy mb-6">
              What is a Trust?
            </h2>
            
            <p className="text-gray-700 mb-6">
              A trust is a legal arrangement where one party, known as the trustor or grantor, 
              gives another party, the trustee, the right to hold title to property or assets for 
              the benefit of a third party, the beneficiary. People use trusts to control how and when property is distributed, to avoid probate, and, in some cases, to reduce federal estate taxes.
            </p>

            <div className="bg-law-gray-light p-6 rounded-lg mb-10">
              <h3 className="text-xl font-serif font-medium text-law-navy mb-3">
                Benefits of Establishing a Trust
              </h3>
              
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Avoids probate for assets properly transferred to the trust and keeps their distribution private</li>
                <li>Provides protection against incapacity</li>
                <li>Offers control over asset distribution</li>
                <li>May reduce estate taxes, depending on the type of trust</li>
                <li>Can protect a beneficiary's inheritance from the beneficiary's creditors</li>
                <li>Can provide for minor children or family members with special needs</li>
              </ul>
            </div>

            <h2 className="text-3xl font-serif font-medium text-law-navy mb-6">
              Types of Trusts We Handle
            </h2>

            <div className="space-y-8 mb-10">
              <TrustType 
                title="Revocable Living Trusts" 
                description="A flexible trust that allows you to maintain control over your assets during your lifetime and specifies how your assets should be managed upon your incapacity or death." 
              />
              
              <TrustType 
                title="Irrevocable Trusts" 
                description="You generally cannot change or revoke these trusts on your own after signing. They can offer asset protection and tax benefits, depending on their terms." 
              />
              
              <TrustType 
                title="Special Needs Trusts" 
                description="Designed to provide for the needs of a disabled beneficiary while preserving their eligibility for government benefits." 
              />
              
              <TrustType 
                title="Charitable Trusts" 
                description="Allows you to leave all or part of your assets to a charitable organization while potentially offering income and tax benefits." 
              />
              
              <TrustType 
                title="Asset Protection Trusts" 
                description="Structured to protect assets you leave to others. Texas law generally does not let you shield your own assets from creditors by placing them in a trust for your own benefit." 
              />
              
              <TrustType 
                title="Spendthrift Trusts" 
                description="Protects the assets you leave to a beneficiary from their creditors or their own spending habits." 
              />
            </div>

            <h2 className="text-3xl font-serif font-medium text-law-navy mb-6">
              Trust Administration Services
            </h2>
            
            <p className="text-gray-700 mb-8">
              After a trust is established, it must be properly administered. Our attorneys provide 
              trust administration services, including:
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <ServiceItem text="Assisting trustees in understanding their fiduciary duties" />
              <ServiceItem text="Managing trust assets and investments" />
              <ServiceItem text="Handling required accounting and tax matters" />
              <ServiceItem text="Distributing assets to beneficiaries" />
              <ServiceItem text="Resolving disputes among beneficiaries" />
              <ServiceItem text="Representing trustees in legal proceedings" />
            </ul>

            {/* CTA */}
            <div className="bg-law-navy p-8 rounded-lg text-center">
              <h3 className="text-2xl font-serif font-medium text-white mb-4">
                Ready to Establish or Administer a Trust?
              </h3>
              
              <p className="text-white/80 mb-6">
                Request a consultation with one of our attorneys to discuss your needs.
              </p>
              
              <Link 
                to="/contact" 
                className="btn-gold-metallic py-3 px-8 rounded inline-block"
              >
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TrustTypeProps {
  title: string;
  description: string;
}

const TrustType = ({ title, description }: TrustTypeProps) => (
  <div className="border-l-4 border-law-gold pl-6">
    <h3 className="text-xl font-serif font-medium text-law-navy mb-2">{title}</h3>
    <p className="text-gray-700">{description}</p>
  </div>
);

interface ServiceItemProps {
  text: string;
}

const ServiceItem = ({ text }: ServiceItemProps) => (
  <div className="flex items-center p-4 bg-law-gray-light rounded">
    <div className="h-2 w-2 rounded-full bg-law-gold mr-3"></div>
    <p className="text-gray-700">{text}</p>
  </div>
);

export default TrustsPage;
