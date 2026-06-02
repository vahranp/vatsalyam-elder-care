import { Reveal } from "./Reveal";
import { PhoneCall, Search, FileHeart, LifeBuoy } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Consultation",
    desc: "We listen to understand your family's needs and concerns.",
  },
  {
    icon: Search,
    title: "Assessment",
    desc: "A thorough evaluation of health, lifestyle, and care requirements.",
  },
  {
    icon: FileHeart,
    title: "Personalized Care Plan",
    desc: "A tailored plan crafted around comfort, dignity, and wellbeing.",
  },
  {
    icon: LifeBuoy,
    title: "Continuous Support",
    desc: "Ongoing care, check-ins, and 24/7 assistance you can count on.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-gradient-primary py-20 text-primary-foreground lg:py-28">
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Our Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Getting Started is Easy
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-10 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-primary-foreground/20 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="relative text-center">
                <span className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-gold">
                  <s.icon className="h-7 w-7" />
                </span>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Step {i + 1}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
