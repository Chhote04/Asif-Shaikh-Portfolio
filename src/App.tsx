import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import { About, Expertise, Experience } from "./components/Sections";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import { Contact, Footer } from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -Number(el.dataset.parallax), ease: "none",
          scrollTrigger: { trigger: el.closest("figure, section"), start: "top top", end: "bottom top", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="skip">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Gallery />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
