import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { BadgeCheck, ClipboardList, Clock, Heart } from "lucide-react";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Trusted & Verified Caregivers",
    desc: "Background-verified, trained professionals you can rely on.",
  },
  {
    icon: ClipboardList,
    title: "Personalized Care Plans",
    desc: "Customized support tailored to every individual's needs.",
  },
  {
    icon: Clock,
    title: "24/7 Support & Assistance",
    desc: "Always available, whenever your family needs us most.",
  },
  {
    icon: Heart,
    title: "Respect, Dignity & Compassion",
    desc: "Every elder is treated with genuine love and respect.",
  },
];

export function WhyTrust() {
  return (
    <section id="why" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Why Families Trust Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            A Standard of Care <span className="text-gradient">You Can Feel</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-gold/25 bg-card p-7 text-center shadow-soft transition-shadow hover:shadow-gold"
              >
                <div className="pointer-events-none absolute inset-x-0 -top-16 mx-auto h-32 w-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold/40 text-gold transition-colors group-hover:bg-gradient-gold group-hover:text-gold-foreground">
                  <r.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
