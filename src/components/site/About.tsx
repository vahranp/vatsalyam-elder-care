import { Reveal } from "./Reveal";
import { Counter } from "./Counter";
import { CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/about-care.jpg";

const stats = [
  { to: 500, suffix: "+", label: "Families Served" },
  { to: 50, suffix: "+", label: "Professional Caregivers" },
  { to: 24, suffix: "/7", label: "Assistance" },
  { to: 98, suffix: "%", label: "Client Satisfaction" },
];

const points = [
  "Compassionate, personalized care",
  "Comfort and dignity at home",
  "Professional, verified caregivers",
];

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2.2rem] border-4 border-white shadow-card">
              <img
                src={aboutImg}
                alt="Elderly couple at home with a professional nurse caregiver"
                className="h-full w-full object-cover"
                width={1024}
                height={1024}
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-gradient-primary px-7 py-5 text-primary-foreground shadow-card sm:block">
              <p className="font-display text-3xl font-bold">
                <Counter to={10} suffix="+" />
              </p>
              <p className="text-xs font-medium opacity-90">Years of trusted care</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              About Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Where Care Comes <span className="text-gradient">From the Heart</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Sai Vatsalyam is dedicated to providing compassionate, professional, and
              personalized care for seniors and recovering patients. We believe every elder
              deserves comfort, dignity, and quality healthcare in the place they call home.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-7 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" />
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card p-4 text-center shadow-soft"
                >
                  <p className="font-display text-2xl font-bold text-primary sm:text-3xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
