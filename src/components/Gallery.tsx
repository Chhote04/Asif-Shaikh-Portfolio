import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { categories, portfolio } from "../config";
import { Heading } from "./ui";

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const items = portfolio.filter((w) => filter === "All" || w.category === filter);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
  const current = index === null ? null : items[index];

  useEffect(() => {
    const d = dialog.current!;
    if (current && !d.open) d.showModal();
    if (!current && d.open) d.close();
    document.documentElement.style.overflow = current ? "hidden" : "";
  }, [current]);

  return (
    <section id="portfolio" className="section">
      <div className="wrap">
        <Heading sub="Every hairstyle tells a story.">The art of<br />transformation.</Heading>
        <p className="mt-4 text-xs text-gold">Demo placeholders only. These are not client results.</p>
        <div role="group" aria-label="Filter portfolio" className="mt-10 flex flex-wrap gap-x-7 gap-y-1">
          {categories.map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={`border-b py-3 text-xs uppercase tracking-[0.2em] transition-colors ${filter === c ? "border-gold text-gold" : "border-transparent text-muted hover:text-ink"}`}>
              {c}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={filter} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((w, i) => (
              <li key={w.src} className="mb-4 break-inside-avoid">
                <button onClick={() => setIndex(i)} className="group block w-full overflow-hidden" aria-label={`Open ${w.title}`}>
                  <img src={w.src} alt={w.alt} width={w.width} height={w.height} loading="lazy" decoding="async" className="tile-img !h-auto" />
                </button>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
      <dialog ref={dialog} aria-label="Image viewer" className="lightbox" onClose={() => setIndex(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => { const dx = e.clientX - startX.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
            <button className="icon-btn absolute right-4 top-4" onClick={() => setIndex(null)} aria-label="Close"><X /></button>
            <img src={current.src} alt={current.alt} draggable={false} className="max-h-[72vh] max-w-full object-contain" />
            <p aria-live="polite" className="eyebrow">{current.title} · {index! + 1} / {items.length}</p>
            <div className="flex gap-4">
              <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft /></button>
              <button className="icon-btn" onClick={() => step(1)} aria-label="Next image"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
