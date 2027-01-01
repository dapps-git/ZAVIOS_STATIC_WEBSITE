"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Clock, Phone, Mail, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-cream min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl space-y-4 mb-14">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
              Get In Touch
            </span>
            <span className="w-14 h-[1.5px] bg-gold" />
          </div>
          <h1 className="saol-heading text-4xl sm:text-5xl text-forest">
            Visit &amp; Reservations
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            Walk-ins are always welcome for coffee and brunch. For larger
            tables, private gatherings, or catering inquiries, send us a note.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Info Card */}
          <div className="lg:col-span-5 bg-forest text-cream p-8 sm:p-10 space-y-8 self-start">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">
                Location &amp; Hours
              </p>
              <h2 className="font-serif text-3xl font-normal">
                Zavios Resto Café
              </h2>
            </div>

            <div className="space-y-5 text-sm text-cream/85">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">Address</p>
                  <p>
                    Door No. KMC VI-203 A, Counter No.04, Kasaragod Circle
                    &apos;F&apos; Block, Kasaragod, Kerala - 671121
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">Opening Hours</p>
                  <p>Monday – Friday: 7:30 AM – 10:00 PM</p>
                  <p>Saturday – Sunday: 8:00 AM – 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">Phone</p>
                  <a href="tel:7511124013" className="hover:text-gold transition-colors">
                    7511124013
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">Email</p>
                  <p>hello@zavioscafe.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white/75 border border-forest/10 p-8 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-forest mx-auto" />
                <h3 className="font-serif text-3xl text-forest">
                  Thank You for Reaching Out
                </h3>
                <p className="text-sm text-ink/80 max-w-md mx-auto">
                  We have received your message and our team will reply shortly.
                  We look forward to welcoming you at Zavios!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center border border-forest text-forest hover:bg-forest hover:text-cream text-xs font-semibold tracking-[0.16em] uppercase px-6 py-2.5 rounded-full transition-colors"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-forest"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      className="w-full bg-cream/60 border border-forest/20 px-4 py-3 text-sm text-ink focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-forest"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      className="w-full bg-cream/60 border border-forest/20 px-4 py-3 text-sm text-ink focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="guests"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-forest"
                    >
                      Party Size (Optional)
                    </label>
                    <input
                      id="guests"
                      type="number"
                      min={1}
                      max={20}
                      placeholder="2 guests"
                      className="w-full bg-cream/60 border border-forest/20 px-4 py-3 text-sm text-ink focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="date"
                      className="block text-xs font-semibold tracking-[0.16em] uppercase text-forest"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      className="w-full bg-cream/60 border border-forest/20 px-4 py-3 text-sm text-ink focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-forest"
                  >
                    Message or Special Requests
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Tell us about your visit, dietary notes, or private event..."
                    className="w-full bg-cream/60 border border-forest/20 px-4 py-3 text-sm text-ink focus:outline-none focus:border-forest"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-white border border-forest text-forest hover:bg-forest hover:text-white font-medium text-[11px] tracking-[0.16em] uppercase px-6 py-2.5 rounded-sm transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

