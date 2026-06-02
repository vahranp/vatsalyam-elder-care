import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

const WHATSAPP = "917671916569";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="bg-accent/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Get in Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Let's Plan Care <span className="text-gradient">Together</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Reach out for a free consultation. We're here for your family, day and night.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <a href="tel:7671916569" className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Phone</p>
                  <p className="font-semibold text-foreground">7671916569</p>
                </a>
                <a href="tel:9392982462" className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Alternate</p>
                  <p className="font-semibold text-foreground">9392982462</p>
                </a>
              </div>

              <a href="mailto:vatsalyameldercare@gmail.com" className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Email</p>
                    <p className="font-semibold text-foreground">vatsalyameldercare@gmail.com</p>
                  </div>
                </div>
              </a>

              <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
                <div className="flex items-center gap-2 bg-card px-4 py-3 text-sm font-medium text-muted-foreground">
                  <MapPin className="h-4 w-4 text-secondary" /> Serving families across the city
                </div>
                <iframe
                  title="Service area map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=78.24%2C17.20%2C78.65%2C17.55&layer=mapnik"
                  className="h-48 w-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-soft transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                </a>
                <a
                  href="tel:7671916569"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold transition-transform hover:scale-105"
                >
                  <AlertCircle className="h-5 w-5" /> Emergency Contact
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-border bg-card p-7 shadow-card sm:p-9"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="Your name" />
                <Field label="Phone" name="phone" type="tel" placeholder="Your phone number" />
              </div>
              <div className="mt-4">
                <Field label="Email" name="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your care needs…"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-transform hover:scale-[1.02]"
              >
                <Send className="h-4 w-4" /> Book a Consultation
              </button>
              {sent && (
                <p className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-medium text-primary">
                  <CheckCircle2 className="h-4 w-4" /> Thank you! We'll get back to you shortly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-ring/30"
      />
    </div>
  );
}
