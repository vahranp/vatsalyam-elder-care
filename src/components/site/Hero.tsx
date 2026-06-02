import { motion } from "motion/react";
import { ShieldCheck, ClipboardList, Clock, HeartHandshake, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-caregiver.jpg";

const badges = [
  { icon: ShieldCheck, label: "Verified Caregivers", pos: "left-[-8%] top-[18%]", delay: 0 },
  { icon: ClipboardList, label: "Personalized Care Plans", pos: "right-[-6%] top-[8%]", delay: 0.6 },
  { icon: Clock, label: "24/7 Support", pos: "left-[-6%] bottom-[16%]", delay: 1.2 },
  { icon: HeartHandshake, label: "Trusted by Families", pos: "right-[-8%] bottom-[10%]", delay: 1.8 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold"
          >
            Compassion · Care · Comfort
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl"
          >
            Compassionate Care for{" "}
            <span className="text-gradient">Every Stage of Life</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Trusted elder care services delivered at home with dignity, respect, and
            professional excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-transform hover:scale-105"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-7 py-3.5 text-sm font-semibold text-primary shadow-soft transition-all hover:border-primary hover:bg-accent"
            >
              Our Services
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
        >
          <div className="overflow-hidden rounded-[2.2rem] border-4 border-white shadow-card">
            <img
              src={heroImg}
              alt="Caregiver holding hands with a smiling elderly woman at home"
              className="h-full w-full object-cover"
              width={1024}
              height={1280}
              fetchPriority="high"
            />
          </div>

          {badges.map((b) => (
            <motion.div
              key={b.label}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
              className={`absolute ${b.pos} hidden items-center gap-2 rounded-2xl glass px-4 py-2.5 shadow-soft sm:flex`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                <b.icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-foreground">{b.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
