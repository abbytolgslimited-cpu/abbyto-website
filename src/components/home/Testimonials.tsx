import { Star } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Jonathan Alistair",
      role: "Corporate Executive",
      initials: "JA",
      text: "ABBYTO has transformed our corporate travel. Their dedicated agents ensure our team arrives in London, rested and ready. Exceptional service."
    },
    {
      name: "Sarah Peters",
      role: "Global Procurement",
      initials: "SP",
      text: "The logistics arm of ABBYTO is exceptional. From cargo to executive passenger services, they handle it with zero stress."
    },
    {
      name: "Bernard Ojo",
      role: "Frequent Flyer",
      initials: "BO",
      text: "I always use ABBYTO for my international flights. Having a real person on WhatsApp to fix issues is a game-changer."
    }
  ];

  return (
    <section className="py-20 bg-[#002537] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Join thousands of satisfied travelers and businesses who rely on ABBYTO for their global mobility needs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="bg-[#00364F] border-none p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed italic mb-8">&quot;{testimonial.text}&quot;</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center font-bold text-lg text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
