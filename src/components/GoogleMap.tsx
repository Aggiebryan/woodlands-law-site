import { officeQuery } from "@/data/office";

const GoogleMap = () => {
  return (
    <div className="h-80 w-full rounded-lg overflow-hidden shadow-md">
      <iframe 
        title="Woodlands Law Location"
        src={`https://www.google.com/maps?q=${officeQuery}&output=embed`} 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default GoogleMap;
