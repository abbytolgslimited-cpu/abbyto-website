import { SectionHeading } from "@/components/ui/SectionHeading";
import { Plane, Search, MessageSquare, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Search className="h-6 w-6 text-primary" />,
      title: "Expert Flight Search",
      description: "We navigate complex global aviation networks to find the most efficient and cost-effective routes for your journey."
    },
    {
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      title: "Corporate Logistics",
      description: "Specialized services tailored for businesses, including group travel, cargo solutions, and executive charters."
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-primary" />,
      title: "Personal WhatsApp Agent",
      description: "No bots. Just real aviation experts available 24/7 on WhatsApp to handle your bookings, changes, and emergencies."
    },
    {
      icon: <Plane className="h-6 w-6 text-primary" />,
      title: "Trusted Global Network",
      description: "Partnered with over 50 major airlines to ensure you have access to the best inventory and priority services worldwide."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Why Travel with ABBYTO" 
          subtitle="We combine the efficiency of modern technology with the personalized touch of a dedicated concierge."
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, idx) => (
            <Card key={idx} className="p-6 border-none shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
