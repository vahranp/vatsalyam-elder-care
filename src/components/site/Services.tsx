import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import {
  Home,
  Stethoscope,
  Accessibility,
  Video,
  UserCheck,
  HeartPulse,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Care Services",
    desc: "Personal care, daily assistance, and warm companionship for everyday comfort.",
  },
  {
    icon: Stethoscope,
    title: "Nursing Care at Home",
    desc: "Skilled nurses for wound care, medication management, and recovery support.",
  },
  {
    icon: Accessibility,
    title: "Elder Assistance",
    desc: "Mobility support, companionship, and dependable help with everyday tasks.",
  },
  {
    icon: Video,
    title: "Doctor Consultation & Coordination",
    desc: "Home visits, online consultations, and seamless care coordination.",
  },
  {
    icon: UserCheck,
    title: "Caretaker & Attendant Services",
    desc: "Verified and trained caregivers for personalized, attentive assistance.",
  },
  {
    icon: HeartPulse,
    title: "Post-Hospital Care Support",
    desc: "Gentle, structured recovery assistance after hospital discharge.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-accent/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Care Designed Around <span className="text-gradient">Your Family</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Comprehensive, professional services delivered with compassion in the comfort of home.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft transition-transform group-hover:scale-110">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
