import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { origin, personId } from "@/components/StructuredData";
import IntakeSchedulerDialog from "@/components/schedule/IntakeSchedulerDialog";
import type { BookingCalendar } from "@/config/scheduling";

interface AttorneyInfo {
  id: string;
  name: string;
  title: string;
  image: string;
  bio: string | JSX.Element;
  education?: string[];
  admissions?: string[];
  awards?: string[];
  metaTitle?: string;
  metaDescription?: string;
  calendar?: BookingCalendar;
  sameAs?: string[];
}

const AttorneyProfilePage = () => {
  const { id: requestedId } = useParams<{ id: string }>();
  const id = requestedId === "gwendolyn-simpson" ? "gwendolyn-rees" : requestedId;
  const [showIntakeDialog, setShowIntakeDialog] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const attorneys: Record<string, AttorneyInfo> = {
    "gwendolyn-rees": {
      id: "gwendolyn-rees",
      name: "Gwendolyn A. Rees",
      title: "Managing Attorney",
      image: "/2027/gwendolyn-rees-portrait.webp",
      metaTitle: "Gwendolyn A. Rees | Managing Attorney | Woodlands Law",
      metaDescription: "Gwendolyn A. Rees is a Baylor Law graduate and the firm's managing attorney. She has practiced since 2007 in civil litigation, probate, and personal injury in Montgomery County, TX.",
      calendar: "gwendolynRees",
      sameAs: ["https://www.avvo.com/attorneys/77380-tx-gwendolyn-simpson-1425610.html", "https://lawyers.justia.com/lawyer/gwendolyn-simpson-1672248"],
      bio: <>
          <p className="mb-4 text-justify">
            Gwendolyn A. Rees is a native Houstonian and a graduate of Baylor Law School. Experienced in the legal field since 1998, and licensed in 2007, Ms. Rees founded a general practice civil firm and has been assisting clients with legal matters involving civil litigation, transactions, probate, and personal injury ever since. In addition to her private practice, Ms. Rees was the staff attorney to the Honorable Kathleen Hamilton in the 359th Judicial District Court in Montgomery County, Texas.
          </p>
          <p className="mb-4 text-justify">
            In 2012, she was voted in by the Board of Judges to sit as a Master/Referee for the 359th District Court. In 2015, Ms. Rees was tapped by Montgomery County to assist in the development and administration of Montgomery County's Veterans' Treatment Court. Additionally, Ms. Rees developed curriculum that was approved by the American Bar Association. She taught legal courses in both traditional and virtual formats to students nationwide as an adjunct professor for the Center for Advanced Legal Studies.
          </p>
          <p className="mb-4 text-justify">
            Ms. Rees has been a member of the College of the State Bar and is a certified mediator. For several years, she has been recognized by the Pro Bono College of the State Bar for her contributions to low-income Texans.
          </p>
          <p className="mb-4 text-justify">
            She currently practices in Montgomery, Harris, and the surrounding counties and is licensed to practice in the State of Texas and the U.S. Southern District of Texas.
          </p>
          <p className="mb-4">
            In her downtime, Ms. Rees enjoys time with her family, reading historical fiction, and traveling.
          </p>
        </>,
      education: ["J.D., Baylor Law School", "B.B.A., LeTourneau University, summa cum laude"],
      admissions: ["State Bar of Texas", "U.S. District Court, Southern District of Texas"],
      awards: ["Pro Bono College of the State Bar", "College of the State Bar of Texas"]
    },
    "bryan-holman": {
      id: "bryan-holman",
      name: "Bryan C. Holman",
      title: "Associate Attorney",
      image: "/2027/bryan-holman-portrait.webp",
      metaTitle: "Bryan Holman | Associate Attorney | Woodlands Law",
      metaDescription: "Bryan Holman is a Texas attorney and South Texas College of Law graduate who worked as an insurance adjuster and entrepreneur serving clients in The Woodlands.",
      calendar: "bryanHolman",
      sameAs: ["https://www.avvo.com/attorneys/77380-tx-bryan-holman-5325264.html"],
      bio: <>
          <p className="mb-4 text-justify">
            Born and raised in Texas, Bryan Holman has dedicated his life to professional excellence and unwavering service. A proud graduate of Texas A&M University, Bryan earned a Bachelor of Science degree, laying a solid foundation for his future academic endeavors. He continued his education by earning a Juris Doctor from the South Texas College of Law.
          </p>
          <p className="mb-4 text-justify">
            Bryan's professional career began in 1999 as an insurance adjuster, where, for nearly 14 years, he represented some of the largest insurance companies in administering claims resulting from a wide range of natural disasters, including hurricanes, floods, blizzards, and firestorms. Bryan's work instilled in him a deep appreciation and passion for the nuances of the law, particularly regarding the legal issues associated with those claims.
          </p>
          <p className="mb-4 text-justify">
            Ever the entrepreneur, Bryan owned and operated a furniture store in Mesquite, Texas, for several years with his wife. Simultaneously, he established a construction and home inspection company in Houston, highlighting his abilities to develop and manage multifaceted businesses.
          </p>
          <p className="mb-4 text-justify">
            Bryan was instrumental at Reynolds & Reynolds in consulting and facilitating the sale and use of software and computer systems for automotive dealerships across the United States. His precision and attention to detail were particularly evident as he prepared contracts for some of the most prestigious automotive groups throughout the country.
          </p>
          <p className="mb-4 text-justify">
            Away from the professional sphere, Bryan is a devoted family man. He treasures the time he spends with his wife and family. He enjoys spending time working with computers, cars, and technology. An outdoor enthusiast, Bryan and his family love to camp, fish, and explore the beauty of nature.
          </p>
        </>,
      education: ["J.D., South Texas College of Law", "B.S., Texas A&M University", "A.S., Blinn College"],
      admissions: ["State Bar of Texas", "U.S. District Court, Southern District of Texas"]
    },
    "bonny-creed": {
      id: "bonny-creed",
      name: "Bonny M. Creed",
      title: "Associate Attorney",
      image: "/2027/bonny-creed-portrait.webp",
      metaTitle: "Bonny M. Creed | Associate Attorney | Woodlands Law",
      metaDescription: "Bonny M. Creed is a Texas attorney, Army combat veteran, and former Killeen police officer who practices personal injury, DTPA, and estate law in The Woodlands.",
      bio: <>
          <p className="mb-4 text-justify">
            Bonny is an Associate Attorney at Woodlands Law, where she focuses her practice on personal injury, DTPA, and estate law. Her career has been about service, first in uniform, then on patrol, and now in the practice of law.
          </p>
          <p className="mb-4 text-justify">
            Bonny is a combat veteran of the United States Army. She served from 2005 to 2012 in the Military Police Corps and in Army Aviation. A dual military couple, she and her husband, Charles, came to Fort Hood in 2010 and chose to make Texas their permanent home.
          </p>
          <p className="mb-4 text-justify">
            After the Army, Bonny served for six years as a patrol officer with the Killeen Police Department. That work gave her a first-hand view of the justice system and a practical understanding of how cases begin long before they reach a courtroom.
          </p>
          <p className="mb-4 text-justify">
            Bonny developed an interest in personal injury law after her husband was struck by a company vehicle, which forced his medical retirement from the Army. She redirected her career and attended South Texas College of Law Houston, where she graduated cum laude. While a student, she was a member of Phi Delta Phi and the Veterans Law Society, and spent several semesters on the Dean's List.
          </p>
          <p className="mb-4 text-justify">
            Before joining Woodlands Law, Bonny served as an Assistant City Attorney for the City of Houston, Municipal Division, where she gained significant experience as a trial attorney prosecuting traffic and ordinance offenses. Bonny is comfortable vehemently advocating for her clients inside and outside of the courtroom.
          </p>
          <p className="mb-4 text-justify">
            Further, Bonny holds a Master of Science in Criminal Justice from Texas A&M University–Central Texas, which she earned with honors in 2013. She also holds a Bachelor of Science in Criminal Justice Sciences from Illinois State University (2008). She is licensed to practice in Texas courts. She also keeps her TCOLE license active and in good standing.
          </p>
          <p className="mb-4">
            Outside the office, Bonny's greatest passion is her family. She and her husband have been married since 2008 and are proud parents of four children, two by birth and two through adoption. In her spare time, you can catch her at her daughter's softball tournaments or her son's soccer games.
          </p>
        </>,
      education: ["J.D., South Texas College of Law Houston, cum laude", "M.S. in Criminal Justice, Texas A&M University–Central Texas, with honors, 2013", "B.S. in Criminal Justice Sciences, Illinois State University, 2008"],
      admissions: ["State Bar of Texas"]
    },
    "courtney-fields": {
      id: "courtney-fields",
      name: "Courtney Fields",
      title: "Legal Assistant",
      image: "/Courtneyblack background.webp",
      metaTitle: "Courtney Fields | Legal Assistant | Woodlands Law",
      metaDescription: "Courtney Fields is a legal assistant at Woodlands Law who manages case documentation, client communication, and office coordination.",
      bio: <>
          <p className="mb-4 text-justify">
            Courtney Fields is a dedicated legal assistant with several years of experience in the legal field. She manages client communications, document preparation, and case files.
          </p>
          <p className="mb-4 text-justify">
            As the first point of contact for many clients, Courtney answers their questions and explains what happens next.
          </p>
          <p className="mb-4 text-justify">
            Courtney's background includes specialized training in legal document preparation, client intake procedures, and office administration. She also handles electronic filing and the firm's case management software.
          </p>
          <p className="mb-4 text-justify">
            Working closely with our attorneys, Courtney coordinates schedules, prepares correspondence, and assists with research.
          </p>
          <p className="mb-4">
            Outside of work, Courtney enjoys hiking, photography, and spending time with her family. 
          </p>
        </>,
      education: ["Paralegal Certificate, Lone Star College", "B.A. in Communication Studies, Texas A&M University"]
    },
    "julie-dunlap": {
      id: "julie-dunlap",
      name: "Julie Dunlap",
      title: "Office Manager",
      image: "/images/22e7fa10-9dd9-40c8-afa7-eee7672da620.png",
      metaTitle: "Julie Dunlap | Office Manager | Woodlands Law",
      metaDescription: "Julie Dunlap is the office manager at Woodlands Law, bringing experience as a Certified Real Estate Appraiser and small business owner to our team.",
      bio: <>
          <p className="mb-4 text-justify">
            Julie Dunlap brings a wealth of diverse professional experience to her role as Office Manager at Woodlands Law. With 18 years as a Certified Real Estate Appraiser, Julie developed exceptional analytical skills and attention to detail that serve her well in managing the administrative operations of our firm.
          </p>
          <p className="mb-4 text-justify">
            Prior to joining our team, Julie was a successful small business owner in the Cypress area, where she operated an ice cream shop for 2.5 years. This entrepreneurial experience gave her valuable insights into business operations, customer service, and the challenges that small business owners face - knowledge that helps her better understand and serve our clients' needs.
          </p>
          <p className="mb-4 text-justify">
            Julie is deeply committed to her community and believes in helping others however she can. She has organized events gathering prom dresses for high school girls and is currently planning a free clothing swap exchange for locals in her area. Her dedication to community service reflects the same caring approach she brings to her work with our clients.
          </p>
          <p className="mb-4 text-justify">
            Outside of work, Julie enjoys listening to live music with friends, hiking, photography, and has recently discovered a passion for birdwatching. Her diverse interests and warm personality make her an excellent first point of contact for clients visiting our office.
          </p>
          <p className="mb-4">
            Julie's educational background includes studies in Education at Sam Houston State University, which has helped her develop strong communication and organizational skills that benefit both our team and our clients.
          </p>
        </>,
      education: ["Education Studies, Sam Houston State University"]
    }
  };

  const attorney = attorneys[id as string];

  if (!attorney) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-serif text-law-purple mb-4">Team Member Not Found</h1>
          <p className="mb-6">The team member profile you are looking for does not exist.</p>
          <Link to="/our-team" className="bg-law-purple hover:bg-law-purple-light text-white font-medium py-3 px-8 rounded transition-colors inline-block">
            Back to Our Team
          </Link>
        </div>
      </div>
    );
  }

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(attorney.id),
    name: attorney.name,
    jobTitle: attorney.title,
    url: `${origin}/team/${attorney.id}/`,
    image: origin + encodeURI(attorney.image),
    description: attorney.metaDescription,
    worksFor: { "@id": `${origin}/#firm` },
    // Education entries read "Degree, School" with an optional honor after the school.
    alumniOf: attorney.education?.map(item => ({ "@type": "EducationalOrganization", name: item.split(", ")[1] })),
    hasCredential: attorney.admissions?.map(name => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "Bar admission", name })),
    award: attorney.awards,
    sameAs: attorney.sameAs,
  };

  return <div className="pt-20">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(person)}</script>
        <link rel="canonical" href={`https://woodlands.law/team/${id}/`} />
        <title>{attorney.metaTitle || `${attorney.name} | ${attorney.title} | Woodlands Law`}</title>
        <meta name="description" content={attorney.metaDescription || `Learn about ${attorney.name}, ${attorney.title} at Woodlands Law.`} />
      </Helmet>
      <div className="relative bg-law-purple py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl text-white font-serif font-semibold mb-2">
            {attorney.name}
          </h1>
          <div className="gold-underline"></div>
          <p className="text-white/80 mt-4 text-xl">{attorney.title}</p>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="rounded-lg overflow-hidden mb-6">
                <img src={attorney.image} alt={attorney.name} className="w-full h-auto object-cover" />
              </div>
              
              {attorney.education && <div className="mb-8">
                  <h3 className="text-xl font-serif text-law-purple mb-3">Education</h3>
                  <ul className="space-y-2">
                    {attorney.education.map((item, index) => <li key={index} className="text-gray-600">{item}</li>)}
                  </ul>
                </div>}
              
              {attorney.admissions && <div className="mb-8">
                  <h3 className="text-xl font-serif text-law-purple mb-3">Bar Admissions</h3>
                  <ul className="space-y-2">
                    {attorney.admissions.map((item, index) => <li key={index} className="text-gray-600">{item}</li>)}
                  </ul>
                </div>}
              
              {attorney.awards && <div className="mb-8">
                  <h3 className="text-xl font-serif text-law-purple mb-3">Honors & Awards</h3>
                  <ul className="space-y-2">
                    {attorney.awards.map((item, index) => <li key={index} className="text-gray-600">{item}</li>)}
                  </ul>
                </div>}
              
              {attorney.calendar ? (
                <button
                  onClick={() => setShowIntakeDialog(true)}
                  className="btn-gold-metallic py-3 px-6 rounded inline-block w-full text-center"
                >
                  Request a Consultation{attorney.id === 'bryan-holman' ? ' with Bryan' : ''}
                </button>
              ) : (
                <Link to="/schedule" className="btn-gold-metallic py-3 px-6 rounded inline-block w-full text-center">
                  Request a Consultation
                </Link>
              )}
            </div>
            
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-serif text-law-purple mb-6">Biography</h2>
              <div className="prose max-w-none text-gray-600">
                {attorney.bio}
              </div>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link to="/our-team" className="border border-law-purple text-law-purple hover:bg-law-purple hover:text-white font-medium py-3 px-6 rounded transition-colors inline-block text-center">
                  Back to Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {attorney.calendar && (
        <IntakeSchedulerDialog
          open={showIntakeDialog}
          onOpenChange={setShowIntakeDialog}
          calendar={attorney.calendar}
        />
      )}
    </div>;
};

export default AttorneyProfilePage;
