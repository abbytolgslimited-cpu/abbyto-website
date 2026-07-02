import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users, Plane, Globe, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Us | ABBYTO Logistic & Global Services",
  description: "Learn about ABBYTO Logistic & Global Services — Nigeria's trusted aviation booking agent. Our story, mission, values, and the team behind your flights.",
};

const values = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "Integrity",
    description: "We are transparent about pricing, availability, and our role as a booking agent — never overpromising what we cannot deliver.",
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "Personal Touch",
    description: "Every client gets a dedicated agent. We know your travel preferences and handle changes, emergencies, and upgrades personally.",
  },
  {
    icon: <Plane className="h-6 w-6 text-primary" />,
    title: "Aviation Expertise",
    description: "With years navigating complex global routes, we find options others miss — from stopovers to alternate airports and class upgrades.",
  },
  {
    icon: <Globe className="h-6 w-6 text-primary" />,
    title: "Global Reach",
    description: "Partnered with 50+ airlines globally, we access worldwide inventory to deliver the best fares for Nigerian travelers.",
  },
];

const milestones = [
  { year: "2018", event: "Founded in Lagos to serve corporate travelers" },
  { year: "2019", event: "Expanded to international leisure market" },
  { year: "2021", event: "Reached 100+ corporate client milestone" },
  { year: "2023", event: "Launched WhatsApp-first concierge model" },
  { year: "2024", event: "500+ clients served across 40 countries" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#002537] py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
            alt="Aviation background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-secondary/20 text-secondary border border-secondary/30 text-sm font-medium px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            Our Story
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 max-w-3xl mx-auto leading-tight">
            Nigeria&apos;s Most Trusted Aviation Booking Partner
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Founded in Lagos, built on trust. ABBYTO bridges Nigerian travelers with the world&apos;s best airlines through personal service and aviation expertise.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                Born from a Need for Better Service
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  ABBYTO Logistic &amp; Global Services was founded after our founders experienced firsthand the frustrations of Nigerian travelers: inflated prices, poor customer service, and lack of transparent information when booking international flights.
                </p>
                <p>
                  We set out to build something different — a booking agency that treats every client like a VIP, operates with full transparency, and leverages technology to provide real-time flight information without the premium price tag.
                </p>
                <p>
                  Today, we serve over 500 corporate clients and individual travelers, connecting Nigeria to the world through personalized WhatsApp support and expert aviation knowledge.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <Button variant="primary" size="lg" className="gap-2">
                    Work With Us <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-96">
                <Image
                  src="https://images.unsplash.com/photo-1529074963764-98f45c47344b?q=80&w=800&auto=format&fit=crop"
                  alt="ABBYTO team"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5 border border-gray-100">
                <p className="text-4xl font-heading font-bold text-primary">500+</p>
                <p className="text-gray-500 text-sm font-medium mt-1">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Our Mission &amp; Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We believe great travel starts with a great relationship between client and agent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <Card key={idx} className="p-8 flex gap-5 items-start border-0 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600 text-lg">From a small Lagos agency to a trusted global partner.</p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-8">
              {milestones.map((m, idx) => (
                <div key={idx} className="flex gap-6 items-start relative">
                  <div className="relative z-10 h-12 w-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-md">
                    <CheckCircle2 className="h-5 w-5 text-white" />
                  </div>
                  <div className="pt-2.5">
                    <span className="text-sm font-bold text-secondary uppercase tracking-wider">{m.year}</span>
                    <p className="text-gray-800 font-medium mt-1">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Corporate Clients" },
              { value: "200+", label: "Destinations" },
              { value: "50+", label: "Airline Partners" },
              { value: "24/7", label: "Agent Support" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-heading font-bold text-secondary">{stat.value}</p>
                <p className="text-gray-300 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Ready to Fly with ABBYTO?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Get in touch with our team today and let us plan your next journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#quote">
              <Button variant="primary" size="lg">Get a Flight Quote</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
