import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — JVA Chase Bookkeeping" },
      { name: "description", content: "Book a free consultation with JVA Chase Bookkeeping in Flower Mound, Texas. Serving clients nationwide." },
      { property: "og:title", content: "Contact JVA Chase" },
      { property: "og:description", content: "Let's get your books in order." },
    ],
  }),
  component: ContactPage,
});

const CONTACT_NAME = "Vinod Nair";
const CONTACT_PHONE = "9452177220";
const WHATSAPP_NUMBER = "19452177220";
const CONTACT_EMAIL = "cbvinod@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  business: string;
  message: string;
};

function extractPayload(form: HTMLFormElement): ContactPayload {
  const fd = new FormData(form);
  return {
    name: String(fd.get("name") ?? "").trim(),
    phone: String(fd.get("phone") ?? "").trim(),
    email: String(fd.get("email") ?? "").trim(),
    business: String(fd.get("business") ?? "").trim(),
    message: String(fd.get("message") ?? "").trim(),
  };
}

function formatInquiryText(fields: ContactPayload) {
  return [
    "New Consultation Inquiry — JVA Chase Bookkeeping",
    "",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone || "N/A"}`,
    `Email: ${fields.email}`,
    `Business Name: ${fields.business || "N/A"}`,
    "",
    "Message:",
    fields.message || "(No message provided)",
  ].join("\n");
}

function buildMailtoHref(fields: ContactPayload) {
  const subject = encodeURIComponent(`New Inquiry from ${fields.name || "Website Visitor"} — JVA Chase Bookkeeping`);
  const body = encodeURIComponent(formatInquiryText(fields));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

function buildWhatsAppHref(fields: ContactPayload) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatInquiryText(fields))}`;
}

function buildSmsHref(fields: ContactPayload) {
  return `sms:+${WHATSAPP_NUMBER}?body=${encodeURIComponent(formatInquiryText(fields))}`;
}

function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastPayload, setLastPayload] = useState<ContactPayload | null>(null);

  function handleWhatsAppSend() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const payload = extractPayload(form);
    setLastPayload(payload);
    window.open(buildWhatsAppHref(payload), "_blank", "noopener,noreferrer");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = extractPayload(form);

    setSubmitting(true);
    setSent(false);
    setErrorMsg(null);
    setLastPayload(payload);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...payload,
          _subject: `New Inquiry from ${payload.name || "Website Visitor"} — JVA Chase Bookkeeping`,
          _replyto: payload.email,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };
      const isOk = res.ok && (data.success === true || data.success === "true");

      if (isOk) {
        setSent(true);
        form.reset();
        return;
      }

      const rawMsg = String(data.message ?? "");
      if (rawMsg.toLowerCase().includes("activat")) {
        setErrorMsg(
          `One-time verification is needed: please open the FormSubmit activation email sent to ${CONTACT_EMAIL} and click Activate Form, or send directly below.`,
        );
      } else {
        setErrorMsg(
          rawMsg || `Could not deliver the form automatically. Please send directly to ${CONTACT_NAME} (${CONTACT_PHONE}) or ${CONTACT_EMAIL} below.`,
        );
      }
    } catch {
      setErrorMsg(
        `Network error while sending the form. Please send directly to ${CONTACT_NAME} (${CONTACT_PHONE}) or ${CONTACT_EMAIL} below.`,
      );
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <section className="relative bg-brand-deep text-cream min-h-[calc(100vh-72px)] overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-hero-glow" />
      
      {/* Floating 3D orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand blur-3xl opacity-40 animate-float-3d" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float-3d" style={{ animationDelay: "-3s" }} />

      <div className="relative mx-auto max-w-[1200px] px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="text-eyebrow text-accent-soft mb-4">Get In Touch</p>
            <h1 className="font-display text-5xl md:text-6xl text-cream leading-[1.08] mb-5">
              Let's get your books in <em className="italic text-accent-soft">order.</em>
            </h1>
            <p className="text-cream/85 text-lg leading-relaxed mb-10 max-w-md">
              Ready to stop stressing about your finances? Reach out for a free, no-obligation consultation.
            </p>
            <div className="space-y-5">
              {[
                {
                  i: <Phone className="h-4 w-4" />,
                  l: "Vinod Nair",
                  v: "9452177220",
                  href: "tel:+19452177220",
                },
                {
                  i: <Phone className="h-4 w-4" />,
                  l: "Ron Dunn",
                  v: "9726975173",
                  href: "tel:+19726975173",
                },
                {
                  i: <Mail className="h-4 w-4" />,
                  l: "Email",
                  v: "cbvinod@gmail.com",
                  href: "mailto:cbvinod@gmail.com",
                },
                {
                  i: <MapPin className="h-4 w-4" />,
                  l: "Office Address",
                  v: "6109 Beau Ridge Ct, Flower Mound, TX",
                },
              ].map((c) => (
                <div key={c.l} className="flex items-start gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-cream/10 text-accent-soft shrink-0">{c.i}</div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-cream/60">{c.l}</div>
                    {c.href ? (
                      <a href={c.href} className="font-semibold text-cream hover:text-accent-soft transition-colors">
                        {c.v}
                      </a>
                    ) : (
                      <div className="font-semibold text-cream">{c.v}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 max-w-sm rounded-2xl bg-white/95 px-5 py-4 shadow-elegant border border-white/20">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-deep/65 mb-2">
                Strategic Partner
              </div>
              <img
                src="/images/anotherlogo.png"
                alt="InsPeak"
                className="h-10 w-auto object-contain"
              />
            </div>
            
            <div className="mt-8 max-w-sm rounded-2xl overflow-hidden shadow-elegant border border-cream/10 relative group">
              <img src="/images/green_revolution.jpg" alt="Dedicated Support" className="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-brand-deep/30 group-hover:bg-transparent transition-colors duration-500" />
              <div className="absolute bottom-4 left-4 right-4 bg-brand/90 backdrop-blur-md rounded-xl p-3 text-sm text-cream border border-cream/10">
                <span className="block font-semibold mb-1">Always Here to Help</span>
                Our team is ready to provide tailored financial solutions for your business.
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-3xl bg-cream/[0.06] border border-cream/15 p-8 backdrop-blur-sm"
            >
              {sent && (
                <div className="mb-5 rounded-xl border border-accent-soft/60 bg-accent/20 p-4 text-sm text-cream animate-pop-in space-y-3">
                  <p>
                    Thanks — your message was sent to {CONTACT_EMAIL} and we will respond within one business day.
                  </p>
                  {lastPayload && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppHref(lastPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] text-white px-4 py-1.5 text-xs font-semibold hover:opacity-95 transition-opacity"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Also Send to {CONTACT_NAME} ({CONTACT_PHONE}) on WhatsApp
                      </a>
                      <a
                        href={buildSmsHref(lastPayload)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 text-cream px-4 py-1.5 text-xs font-semibold hover:bg-cream/10 transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Send SMS ({CONTACT_PHONE})
                      </a>
                    </div>
                  )}
                </div>
              )}
              {errorMsg && (
                <div className="mb-5 rounded-xl border border-destructive/60 bg-destructive/20 p-4 text-sm text-cream animate-pop-in space-y-3">
                  <p>{errorMsg}</p>
                  {lastPayload && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppHref(lastPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] text-white px-4 py-1.5 text-xs font-semibold hover:opacity-95 transition-opacity"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Send to {CONTACT_NAME} ({CONTACT_PHONE}) on WhatsApp
                      </a>
                      <a
                        href={buildSmsHref(lastPayload)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 text-cream px-4 py-1.5 text-xs font-semibold hover:bg-cream/10 transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Send SMS ({CONTACT_PHONE})
                      </a>
                      <a
                        href={buildMailtoHref(lastPayload)}
                        className="inline-flex items-center rounded-full bg-cream text-brand-deep px-4 py-1.5 text-xs font-semibold hover:bg-accent-soft transition-colors"
                      >
                        Open in Email App ({CONTACT_EMAIL})
                      </a>
                    </div>
                  )}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Jane Smith" required />
                <Field label="Phone" name="phone" placeholder="Your phone number" />
              </div>
              <Field label="Email" name="email" placeholder="you@business.com" type="email" required />
              <Field label="Business name" name="business" placeholder="Your Company LLC" />
              <div className="mb-5">
                <label className="block text-xs font-semibold uppercase tracking-wide text-cream/75 mb-2">How can we help?</label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us a bit about your books…"
                  className="w-full rounded-xl bg-cream/10 border border-cream/20 px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-accent-soft resize-none"
                />
              </div>
              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {submitting ? "Sending..." : `Send Message to ${CONTACT_EMAIL}`}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(37,211,102,0.35)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp to {CONTACT_NAME} ({CONTACT_PHONE})
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold uppercase tracking-wide text-cream/75 mb-2">{label}</label>
      <input
        {...rest}
        className="w-full rounded-xl bg-cream/10 border border-cream/20 px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-accent-soft"
      />
    </div>
  );
}
