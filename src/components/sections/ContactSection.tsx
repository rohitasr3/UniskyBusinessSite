"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_CONTENT } from "@/data/company";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <SectionShell
      id="contact"
      surface="light"
      eyebrow={CONTACT_CONTENT.eyebrow}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <RevealText
            as="h2"
            lines={CONTACT_CONTENT.headlineLines}
            className="type-h1 text-ink-dark"
          />

          <div className="mt-8 mb-8">
            <HairlineRule tone="light" />
          </div>

          <p className="type-lead text-ink-muted-dark max-w-[44ch]">
            {CONTACT_CONTENT.subtitle}
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center bg-brand-white border border-black/10 text-ink-dark shrink-0">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark">
                  Official Email
                </span>
                <a
                  href={`mailto:${CONTACT_CONTENT.details.email}`}
                  className="mt-1 block text-sm font-medium text-ink-dark hover:text-brand-gold transition-colors"
                >
                  {CONTACT_CONTENT.details.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center bg-brand-white border border-black/10 text-ink-dark shrink-0">
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark">
                  Phone
                </span>
                <p className="mt-1 text-sm font-medium text-ink-dark">
                  {CONTACT_CONTENT.details.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center bg-brand-white border border-black/10 text-ink-dark shrink-0">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark">
                  Office Address
                </span>
                <p className="mt-1 text-sm font-medium text-ink-dark">
                  {CONTACT_CONTENT.details.address}
                </p>
                <p className="mt-1 text-xs text-ink-muted-dark">
                  {CONTACT_CONTENT.details.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-black/10">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark">
              Social Channels
            </span>
            <div className="mt-3 flex flex-wrap gap-3">
              {CONTACT_CONTENT.socialLinks.map((soc) =>
                soc.href ? (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-black/15 bg-brand-white px-4 py-2 text-xs font-mono uppercase text-ink-dark hover:border-brand-gold transition-colors"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    key={soc.label}
                    className="inline-flex items-center border border-black/10 bg-brand-white/70 px-4 py-2 text-xs font-mono uppercase text-ink-muted-dark"
                    title="Configure social URL in src/data/company.ts"
                  >
                    {soc.label}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-brand-white border border-black/12 p-7 md:p-12">
            {submitted ? (
              <div className="py-12 space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-brand-gold text-brand-black">
                  <Check className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink-dark">
                  Message Recorded (Demo)
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted-dark max-w-md">
                  Thank you, {name}. Your inquiry has been validated in this
                  demonstration form. Connect your preferred backend API or email
                  service when deploying live.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="mt-2 inline-flex items-center border border-black/20 px-5 py-2.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:bg-brand-black hover:text-brand-white transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-muted-dark/60 focus:border-brand-black focus:bg-brand-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-muted-dark/60 focus:border-brand-black focus:bg-brand-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Corporate inquiry, media, or general question"
                    className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-muted-dark/60 focus:border-brand-black focus:bg-brand-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message for the Unisky corporate desk..."
                    className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark placeholder:text-ink-muted-dark/60 focus:border-brand-black focus:bg-brand-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-brand-black px-8 py-4 text-xs font-mono tracking-[0.16em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
