import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { testimonials } from "../config";
import { Heading } from "./ui";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const step = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);
  const t = testimonials[i];
  return (
    <section id="testimonials" className="section">
      <div className="wrap">
        <Heading>Beautiful words.<br />Beautiful experiences.</Heading>
        <div className="mt-14 min-h-64" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              {t.demo && <span className="border border-gold px-3 py-1 text-xs uppercase tracking-widest text-gold">Demo content, not a real review</span>}
              <blockquote className="mt-6 max-w-4xl font-display text-3xl italic leading-tight md:text-5xl">“{t.quote}”</blockquote>
              <figcaption className="eyebrow mt-6 !text-muted">{t.name} · {t.service}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex gap-4">
          <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous testimonial"><ChevronLeft /></button>
          <button className="icon-btn" onClick={() => step(1)} aria-label="Next testimonial"><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}
