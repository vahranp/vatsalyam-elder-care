import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";

const testimonials = [
  {
    quote: "The caregivers treated my mother like family. Their warmth and professionalism gave us complete peace of mind.",
    name: "Lakshmi Reddy",
    role: "Daughter of a client",
    avatar: avatar1,
  },
  {
    quote: "Professional, caring and always available. Sai Vatsalyam handled my father's post-surgery recovery beautifully.",
    name: "Anil Kumar",
    role: "Son of a client",
    avatar: avatar2,
  },
  {
    quote: "Sai Vatsalyam gave us peace of mind during a difficult time. Truly compassionate, dignified care.",
    name: "Priya Sharma",
    role: "Family member",
    avatar: avatar3,
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="bg-accent/40 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Loved by <span className="text-gradient">Families We Serve</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-12">
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-card sm:p-12">
              <Quote className="absolute right-8 top-8 h-12 w-12 text-gold/15" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">
                    “{t.quote}”
                  </p>
                  <div className="mt-7 flex items-center gap-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-14 w-14 rounded-full border-2 border-gold/40 object-cover"
                      width={56}
                      height={56}
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-soft transition-colors hover:bg-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index ? "w-7 bg-gradient-gold" : "w-2.5 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-soft transition-colors hover:bg-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
