import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { origin } from "@/components/StructuredData";
import ServicesPageHeader from "@/components/ServicesPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fetchEventBySlug, type WordPressEvent } from "@/services/wordPressService";
import NewsletterSignup from "@/components/blog/NewsletterSignup";
import { useInitialEvents } from '@/components/blog/BlogDataContext';
import { articleProse } from '@/lib/article-prose';
import { formatEventDate as eventDateLabel, formatEventTime, isPastEvent } from '@/lib/event-date';

const EventPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const initialEvent = useInitialEvents().find(event => event.slug === slug) || null;
  const [event, setEvent] = useState<WordPressEvent | null>(initialEvent);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadEvent();
  }, [slug]);

  const loadEvent = async () => {
    if (!slug) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const fetchedEvent = await fetchEventBySlug(slug);
      setEvent(fetchedEvent);
    } catch (err) {
      console.error("Error fetching event:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch event");
    } finally {
      setLoading(false);
    }
  };

  const formatEventDate = eventDateLabel;
  const getEventTime = formatEventTime;

  // Function to get event location
  const getEventLocation = (event: WordPressEvent) => {
    return event.event_location || "Location TBA";
  };

  // Function to get registration link
  const getRegistrationLink = (event: WordPressEvent) => {
    return event.registration_link || "/schedule";
  };

  const isEventPast = isPastEvent;

  if (loading) {
    return (
      <div className="pt-20">
        <ServicesPageHeader 
          title="Loading..." 
          description="Please wait while the event loads."
        />
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-80 bg-gray-200 rounded-lg mb-8"></div>
            <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="pt-20">
        <ServicesPageHeader 
          title="Event Not Found" 
          description="Sorry, we couldn't find the event you're looking for."
        />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-red-600 mb-6">{error || "Failed to load event"}</p>
          <Button
            onClick={() => navigate("/news-events")}
            className="bg-law-purple hover:bg-law-purple-light text-white"
          >
            Return to News & Events
          </Button>
        </div>
      </div>
    );
  }

  const isPast = isEventPast(event);

  const stripHtml = (html: string) => html.replace(/<[^>]*>/g, '').trim();
  const eventDescription = stripHtml(event.excerpt.rendered).slice(0, 160);
  const imagePath = event._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  return (
    <div className="pt-20 font-serif">
      <Helmet>
        <title>{stripHtml(event.title.rendered)} | Woodlands Law Events</title>
        <meta name="description" content={eventDescription} />
        <meta property="og:title" content={stripHtml(event.title.rendered)} />
        <meta property="og:description" content={eventDescription} />
        <meta property="og:type" content="article" />
        {imagePath && <meta property="og:image" content={new URL(imagePath, origin).href} />}
        <link rel="canonical" href={`https://woodlands.law/events/${slug}`} />
      </Helmet>
      <ServicesPageHeader
        title={event.title.rendered}
        description="Event Details"
      />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Featured Image */}
            {event._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
              <div className="mb-8">
                <img 
                  src={event._embedded["wp:featuredmedia"][0].source_url}
                  alt={event._embedded["wp:featuredmedia"][0].alt_text || event.title.rendered}
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
            )}

            {/* Event Status Badge */}
            {isPast && (
              <div className="mb-6">
                <span className="inline-block bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium">
                  Past Event
                </span>
              </div>
            )}
            
            {/* Event Content */}
            <div 
              className={articleProse}
              dangerouslySetInnerHTML={{ 
                __html: event.content?.rendered || event.excerpt.rendered 
              }}
            />
            
            <div className="mt-8 border-t border-gray-200 pt-8">
              <Link 
                to="/news-events" 
                className="inline-flex items-center text-law-purple hover:text-law-gold transition-colors"
              >
                ← Back to News & Events
              </Link>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Event Details Card */}
            <Card className="bg-law-gray-light mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-serif font-bold text-law-purple mb-6">Event Details</h3>
                
                <div className="space-y-4">
                  {/* Date */}
                  <div className="flex items-start">
                    <Calendar className="text-law-gold w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-law-purple">Date</p>
                      <p className="text-gray-700">{formatEventDate(event)}</p>
                    </div>
                  </div>
                  
                  {/* Time */}
                  <div className="flex items-start">
                    <Clock className="text-law-gold w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-law-purple">Time</p>
                      <p className="text-gray-700">{getEventTime(event)}</p>
                    </div>
                  </div>
                  
                  {/* Location */}
                  <div className="flex items-start">
                    <MapPin className="text-law-gold w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-law-purple">Location</p>
                      <p className="text-gray-700">{getEventLocation(event)}</p>
                    </div>
                  </div>
                </div>
                
                {/* Registration Button */}
                {!isPast && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link 
                      to={getRegistrationLink(event)}
                      className="w-full bg-law-purple hover:bg-law-purple-light text-white font-medium py-3 px-4 rounded transition-colors inline-block text-center"
                    >
                      <Users className="inline w-4 h-4 mr-2" />
                      Register for Event
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Contact Card */}
            <Card className="bg-law-purple text-white mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-serif font-bold mb-4">Questions?</h3>
                <p className="text-white/90 mb-4">
                  Have questions about this event? Contact us for more information.
                </p>
                <Link 
                  to="/schedule"
                  className="bg-law-gold text-law-purple font-medium py-2 px-4 rounded hover:bg-law-gold-light transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </CardContent>
            </Card>
            
            {/* Newsletter Signup */}
            <NewsletterSignup />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPage;
