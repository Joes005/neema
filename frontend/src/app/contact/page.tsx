import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import ConsultationCTA from "@/components/ConsultationCTA";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Mail, MapPin, Phone, Clock, CheckCircle } from "lucide-react";
import { submitInquiry } from "@/config/submitInquiry";

export const metadata = {
  title: "Contact | LUVELLE INTERIORS",
  description:
    "Contact LUVELLE INTERIORS to schedule a residential interior design consultation in Erode and across Tamil Nadu.",
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    const result = await submitInquiry({
      ...formData,
      source: "contact_page",
    });

    setIsSubmitting(false);
    if (result.success) {
      setStatus({ type: "success", message: result.message });
      setFormData({ name: "", phone: "", email: "", message: "" });
    } else {
      setStatus({ type: "error", message: result.message });
    }
  };

  return (
    <div className="relative z-0 bg-[#1C1B18]">
      <div className="relative z-10 bg-[#F9F8F3] text-[#1C1B18] min-h-screen flex flex-col overflow-x-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
        <Navbar />
        <main className="flex-1">

          <section className="pt-24 sm:pt-36 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
            <RevealOnScroll direction="up">
              <p className="eyebrow text-[#71552F]">GET IN TOUCH</p>
              <h1 className="display-1 mt-4 text-[#1C1B18]">
                Let's discuss your residence.
              </h1>
              <p className="lede mt-6 max-w-2xl text-[#1C1B18]/80">
                Whether you have a new home handover date in Erode or want to design a bespoke residence across Tamil Nadu, we look forward to hearing your vision.
              </p>
            </RevealOnScroll>

            <div className="mt-8 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
              {/* Direct Contact Info */}
              <div className="lg:col-span-5 space-y-6 sm:space-y-8 bg-white p-5 sm:p-8 lg:p-10 rounded-2xl border border-[#1C1B18]/10 shadow-sm min-w-0">
                <div>
                  <h3 className="font-serif text-2xl text-[#1C1B18] mb-1">
                    Studio Details
                  </h3>
                  <p className="text-sm font-medium text-[#C5A880] mb-3">
                    Kavin Govindaraj · Founder & Interior Designer
                  </p>
                  <p className="text-sm font-normal text-[#1C1B18]/80 leading-relaxed">
                    Consultations are held by appointment at our studio or directly on site at your residence location.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#1C1B18]/10">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#C5A880] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B18]">
                        Studio Address
                      </h4>
                      <p className="text-sm font-medium text-[#1C1B18] mt-0.5">
                        C 47, Sampath Nagar
                      </p>
                      <p className="text-sm text-[#1C1B18]/75">
                        Erode, Tamil Nadu, India
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=C+47+Sampath+Nagar+Erode"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#C5A880] hover:text-[#71552F] font-semibold tracking-wide uppercase mt-1.5 group"
                      >
                        <span>View on Google Maps</span>
                        <span className="transition-transform group-hover:translate-x-0.5">→</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#C5A880] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B18]">
                        Email
                      </h4>
                      <a
                        href="mailto:studio@luvelleinteriors.com"
                        className="text-sm text-[#C5A880] hover:underline mt-0.5 block break-all"
                      >
                        studio@luvelleinteriors.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#C5A880] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B18]">
                        Phone
                      </h4>
                      <a
                        href="tel:+919944499167"
                        className="text-sm text-[#1C1B18]/75 hover:text-[#C5A880] mt-0.5 block"
                      >
                        +91 99444 99167
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#C5A880] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B18]">
                        Hours
                      </h4>
                      <p className="text-sm text-[#1C1B18]/75 mt-0.5">
                        Mon – Sat: 09:30 AM – 06:30 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inline Form Container */}
              <div className="lg:col-span-7 bg-white p-5 sm:p-8 lg:p-10 rounded-2xl border border-[#1C1B18]/10 shadow-sm min-w-0">
                <h3 className="font-serif text-2xl text-[#1C1B18] mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-[#1C1B18]/60 mb-6">
                  Our team responds to all residential project inquiries within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#1C1B18]/70 mb-1.5 font-medium">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full bg-[#F9F8F3] border border-[#1C1B18]/15 rounded-lg px-4 py-3 text-sm text-[#1C1B18] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.16em] text-[#1C1B18]/70 mb-1.5 font-medium">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#F9F8F3] border border-[#1C1B18]/15 rounded-lg px-4 py-3 text-sm text-[#1C1B18] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#1C1B18]/70 mb-1.5 font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full bg-[#F9F8F3] border border-[#1C1B18]/15 rounded-lg px-4 py-3 text-sm text-[#1C1B18] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#1C1B18]/70 mb-1.5 font-medium">
                      Project Notes & Timeline
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about the property location, size, and your planned handover date..."
                      className="w-full bg-[#F9F8F3] border border-[#1C1B18]/15 rounded-lg px-4 py-3 text-sm text-[#1C1B18] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  {status.type === "success" && (
                    <div className="flex items-start gap-2.5 rounded-lg border border-emerald-700/20 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-900">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {status.type === "error" && (
                    <div className="rounded-lg border border-red-700/20 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-900">
                      {status.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-ink w-full py-3.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? "Sending Inquiry..." : "Submit Inquiry"}</span>
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Studio Map Location Section */}
          <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
            <RevealOnScroll direction="up">
              <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-[#1C1B18]/10 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <p className="eyebrow text-[#71552F]">Find Our Studio</p>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B18] mt-1">
                      C 47, Sampath Nagar, Erode
                    </h2>
                    <p className="text-sm text-[#1C1B18]/70 mt-1">
                      Located in Sampath Nagar, Erode, Tamil Nadu
                    </p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=C+47+Sampath+Nagar+Erode"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ink self-start sm:self-auto py-3 px-6 text-xs whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                  </a>
                </div>

                <div className="w-full h-[320px] sm:h-[420px] rounded-xl overflow-hidden border border-[#1C1B18]/10 bg-[#F9F8F3]">
                  <iframe
                    title="LUVELLE INTERIORS - C 47, Sampath Nagar, Erode"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://maps.google.com/maps?q=C%2047%2C%20Sampath%20Nagar%2C%20Erode&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </section>

          <ConsultationCTA />

        </main>
      </div>
      <Footer />
    </div>
  );
}
