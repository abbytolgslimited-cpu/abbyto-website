"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

const contactDetails = [
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    label: "Phone",
    value: "+234 803 727 5490",
    href: "tel:+2348037275490",
  },
  {
    icon: <MessageCircle className="h-6 w-6 text-[#25D366]" />,
    label: "WhatsApp",
    value: "Chat with an Agent",
    href: "https://wa.me/2348037275490",
  },
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    label: "Email",
    value: "support@abbyto.com",
    href: "mailto:support@abbyto.com",
  },
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    label: "Office",
    value: "Lagos, Nigeria",
    href: "#",
  },
  {
    icon: <Clock className="h-6 w-6 text-primary" />,
    label: "Hours",
    value: "24/7 WhatsApp Support",
    href: null,
  },
];

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `*Contact Form Submission*\n\n*Name:* ${form.name}\n*Email:* ${form.email}\n*Phone:* ${form.phone}\n*Subject:* ${form.subject}\n\n*Message:*\n${form.message}`
    );
    window.open(`https://wa.me/2348037275490?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="h-16 w-16 text-green-500 mb-6" />
        <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">
          Message Sent!
        </h3>
        <p className="text-gray-600 mb-6 max-w-sm">
          Your message has been forwarded to WhatsApp. An agent will respond
          shortly.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-accent">*</span>
          </label>
          <Input
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number <span className="text-accent">*</span>
          </label>
          <Input
            type="tel"
            name="phone"
            placeholder="+234 800 000 0000"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address <span className="text-accent">*</span>
        </label>
        <Input
          type="email"
          name="email"
          placeholder="john@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Subject <span className="text-accent">*</span>
        </label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          className="flex h-12 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select a topic...</option>
          <option>Flight Booking Inquiry</option>
          <option>Price Quote Request</option>
          <option>Existing Booking Support</option>
          <option>Corporate / Group Travel</option>
          <option>Cargo & Logistics</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          required
          placeholder="Tell us about your travel needs, dates, destinations, or any questions..."
          className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-400 resize-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
        <Send className="h-4 w-4" /> Send via WhatsApp
      </Button>
      <p className="text-xs text-center text-gray-400">
        Submitting will open WhatsApp with your message pre-filled.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#002537] py-20 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="inline-block bg-secondary/20 text-secondary border border-secondary/30 text-sm font-medium px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            We&apos;re Here to Help
          </h1>
          <p className="text-gray-300 text-lg">
            Reach our agents via WhatsApp, phone, or email. We respond to all
            inquiries within minutes.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
                  Contact Information
                </h2>
                <p className="text-gray-500 leading-relaxed">
                  Our agents are available 24/7. The fastest way to reach us is
                  via WhatsApp.
                </p>
              </div>

              <div className="space-y-4">
                {contactDetails.map((item) => (
                  <div key={item.label}>
                    {item.href && item.href !== "#" ? (
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all group"
                      >
                        <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            {item.label}
                          </p>
                          <p className="text-gray-900 font-semibold">{item.value}</p>
                        </div>
                      </Link>
                    ) : (
                      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            {item.label}
                          </p>
                          <p className="text-gray-900 font-semibold">{item.value}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <Link
                href="https://wa.me/2348037275490"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white gap-2"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" />
                  Open WhatsApp Now
                </Button>
              </Link>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="p-8 shadow-sm border-0">
                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-gray-500 mb-8">
                  Fill in the form and we&apos;ll forward your inquiry directly to our WhatsApp.
                </p>
                <ContactForm />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Strip */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading font-bold text-gray-900 text-center mb-10">
            Quick Answers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "How long does it take to get a quote?",
                a: "Most quotes are delivered within 15–30 minutes during business hours via WhatsApp.",
              },
              {
                q: "Do you accept payments on the website?",
                a: "No. Payments are handled directly with the airline after we confirm your booking via WhatsApp.",
              },
              {
                q: "Can you book group or corporate travel?",
                a: "Absolutely. Group bookings (10+ pax) and corporate accounts are our specialty.",
              },
              {
                q: "What if I need to cancel or change my flight?",
                a: "Contact your agent immediately on WhatsApp. We handle all changes per the airline's policy.",
              },
            ].map((faq, idx) => (
              <Card key={idx} className="p-6 border-0 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
