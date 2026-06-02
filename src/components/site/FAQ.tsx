import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "How do I book a caregiver?",
    a: "Simply reach out via our contact form, phone, or WhatsApp. We'll schedule a free consultation, assess your needs, and match you with the right caregiver — usually within 24–48 hours.",
  },
  {
    q: "Are caregivers background verified?",
    a: "Yes. Every caregiver undergoes thorough background verification, skills assessment, and training before joining our team, so your family is always in safe, trusted hands.",
  },
  {
    q: "Can services be customized?",
    a: "Absolutely. We build personalized care plans tailored to each individual's health, lifestyle, and preferences — and adjust them as needs evolve.",
  },
  {
    q: "Do you provide emergency support?",
    a: "Yes. Our team offers 24/7 support and assistance, with rapid response coordination for emergencies and urgent care needs.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Questions, <span className="text-gradient">Answered</span>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => {
            const active = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.06}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-card shadow-soft transition-colors ${
                    active ? "border-secondary/40" : "border-border"
                  }`}
                >
                  <button
                    onClick={() => setOpen(active ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={active}
                  >
                    <span className="font-display text-lg font-semibold text-foreground">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: active ? 45 : 0 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-primary"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
