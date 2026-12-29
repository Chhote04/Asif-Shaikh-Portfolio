import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { site } from "../config";
import { Button } from "./ui";

const Sculpture = lazy(() => import("../three/Sculpture"));
const hasWebGL = () => !!document.createElement("canvas").getContext("webgl2");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [reduce, setReduce] = useState(false);
  const [lite, setLite] = useState(false);
  const [visible, setVisible] = useState(true);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches);
    setLite(matchMedia("(max-width: 767px)").matches);
    // load 3D only after the page has loaded and the browser is idle
    let idle = 0;
    const start = () => {
      const run = () => setGl(hasWebGL());
      idle = typeof requestIdleCallback === "function" ? requestIdleCallback(run, { timeout: 2000 }) : window.setTimeout(run, 500);
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(ref.current!);
    return () => {
      removeEventListener("load", start);
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      clearTimeout(idle);
      io.disconnect();
    };
  }, []);

  const line = (text: string, delay: number) => (
    <span className="block overflow-hidden pb-[0.04em]">
      <span className="rise block" style={{ animationDelay: `${delay}s` }}>{text}</span>
    </span>
  );
  const [first, last] = site.artistName.split(" ");

  return (
    <section id="home" ref={ref} className="relative min-h-svh overflow-hidden">
      <div aria-hidden className="hero-disc" />
      <div className="absolute inset-0 opacity-60 md:opacity-100">
        {gl && <Suspense fallback={null}><Sculpture lite={lite} active={visible} still={reduce} /></Suspense>}
      </div>
      <img src={site.heroImage} alt={`${site.artistName}, hair artist in Gwalior`} width={786} height={1300}
        fetchPriority="high" data-parallax="8" className="hero-portrait appear" />
      <div aria-hidden className="hero-fade" />
      <div className="wrap relative flex min-h-svh flex-col pb-10">
        <p className="eyebrow mb-4">{site.profession}</p>
        <h1 className="font-display text-[clamp(4.4rem,14vw,12rem)] uppercase leading-[0.82]">
          {line(first, 0.15)}
          <span className="block">{line(`${last}.`, 0.3)}</span>
        </h1>
        <p className="mt-6 font-display text-2xl italic text-gold md:text-3xl">{site.tagline}</p>
        <p className="mt-4 max-w-md text-muted">{site.heroText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="portfolio">Explore my work</Button>
          <Button to="contact" outline>Book an appointment</Button>
        </div>
        <dl className="mt-10 flex gap-10 border-t border-line pt-5 lg:max-w-md">
          {[[site.experienceYears, "+", "Years experience"], [site.lakmeYears, "", "Years at Lakmé Beauty"]].map(([n, plus, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="eyebrow !text-muted">{label}</dt>
              <dd className="font-display text-5xl">{String(n).padStart(2, "0")}<span className="text-gold">{plus}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
