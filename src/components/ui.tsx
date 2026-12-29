import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { goTo, reducedMotion } from "../lib";

export const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div data-reveal="" className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}>
    {children}
  </motion.div>
);

export const Heading = ({ children, sub }: { children: ReactNode; sub?: string }) => (
  <Reveal>
    <span className="mb-5 block h-px w-14 bg-gold" />
    <h2 className="font-display text-[clamp(2.1rem,9.4vw,6.5rem)] uppercase leading-[0.92]">{children}</h2>
    {sub && <p className="mt-4 text-muted">{sub}</p>}
  </Reveal>
);

/** Magnetic button. `to` scrolls to a section; otherwise it is a normal button. */
export function Button({ children, to, outline, type = "button", className = "" }:
  { children: ReactNode; to?: string; outline?: boolean; type?: "button" | "submit"; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const el = ref.current!, r = el.getBoundingClientRect();
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.15}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`;
  };
  return (
    <button ref={ref} type={type} onClick={to ? () => goTo(to) : undefined} onPointerMove={move}
      onPointerLeave={() => (ref.current!.style.translate = "")}
      className={`btn group ${outline ? "btn-outline" : "btn-gold"} ${className}`}>
      {children}
      <ArrowUpRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </button>
  );
}
