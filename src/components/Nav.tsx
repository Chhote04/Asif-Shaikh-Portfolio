import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "../config";
import { goTo } from "../lib";
import { Button } from "./ui";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => {
      setSolid(scrollY > 40);
      let current = "home";
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const jump = (id: string) => { setOpen(false); document.body.style.overflow = ""; goTo(id); };
  const link = (id: string, label: string, cls: string) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
      onClick={(e) => { e.preventDefault(); jump(id); }}
      className={`${cls} uppercase transition-colors hover:text-gold ${active === id ? "text-gold" : "text-ink"}`}>
      {label}
    </a>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${solid || open ? "border-line bg-night/90 backdrop-blur" : "border-transparent"}`}>
      <div className="wrap flex h-20 items-center justify-between">
        <a href="#home" onClick={(e) => { e.preventDefault(); jump("home"); }} className="leading-none">
          <span className="block font-display text-2xl uppercase tracking-wider">{site.artistName}</span>
          <span className="eyebrow !text-[0.6rem]">Hair Artist</span>
        </a>
        <nav aria-label="Main" className="hidden gap-8 lg:flex">{nav.map(([id, l]) => link(id, l, "text-xs tracking-[0.22em]"))}</nav>
        <Button to="contact" className="!hidden !py-3 sm:!inline-flex">Book Appointment</Button>
        <button className="grid h-12 w-12 place-items-center lg:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="wrap flex h-[calc(100dvh-5rem)] flex-col gap-6 overflow-y-auto bg-night pt-10 lg:hidden">
            {nav.map(([id, l]) => link(id, l, "font-display text-5xl"))}
            <button className="btn btn-gold mt-4 self-start" onClick={() => jump("contact")}>Book Appointment</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
