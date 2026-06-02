import { Phone, Mail, Facebook, Instagram, Twitter, Heart } from "lucide-react";
import logo from "@/assets/logo.png";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Home Care Services",
  "Nursing Care at Home",
  "Elder Assistance",
  "Doctor Coordination",
  "Post-Hospital Care",
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Sai Vatsalyam Elder Care Services logo"
                className="h-14 w-14 rounded-full bg-white/95 object-contain p-1"
                width={56}
                height={56}
                loading="lazy"
              />
              <div className="leading-tight">
                <p className="font-display text-lg font-bold">Sai Vatsalyam</p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">Elder Care Services</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/75">
              Compassionate, professional elder care delivered at home with dignity, respect, and
              warmth.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gradient-gold hover:text-gold-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/saivatsalyameldercare/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gradient-gold hover:text-gold-foreground"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gradient-gold hover:text-gold-foreground"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-primary-foreground/75 transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s} className="text-sm text-primary-foreground/75">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" /> 7671916569
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" /> 9392982462
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" /> vatsalyameldercare@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-center">
          <p className="font-serif text-xl text-gold">
            “Because Every Elder Deserves a Vatsalyam.”
          </p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} Sai Vatsalyam Elder Care Services. Made with
            <Heart className="h-3.5 w-3.5 fill-gold text-gold" /> for families.
          </p>
        </div>
      </div>
    </footer>
  );
}
