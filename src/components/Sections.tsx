import { MapPin } from "lucide-react";
import { about, expertise, expertiseIntro, site, timeline } from "../config";
import { Heading, Reveal } from "./ui";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <figure className="relative aspect-[4/5] overflow-hidden border-b border-gold">
            <div aria-hidden className="absolute left-1/2 top-[8%] aspect-square w-[75%] -translate-x-1/2 rounded-full border border-gold" />
            <img src={site.aboutImage} alt={`${site.artistName}, professional hair stylist in Gwalior`} width={655} height={1211} loading="lazy" decoding="async" data-parallax="6"
              className="relative h-[108%] w-full object-cover object-top" />
          </figure>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Heading>Behind<br />the art.</Heading>
          <Reveal><p className="mt-10 font-display text-3xl italic leading-tight md:text-4xl">“{about.lead}”</p></Reveal>
          {about.body.map((p) => <Reveal key={p}><p className="mt-6 max-w-xl text-muted">{p}</p></Reveal>)}
          <Reveal className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8">
            <p><b className="stat">{site.experienceYears}+</b><span className="eyebrow">Years experience</span></p>
            <p><b className="stat">{site.lakmeYears}</b><span className="eyebrow">Years at Lakmé Beauty</span></p>
            <p className="col-span-2 flex items-center gap-2"><MapPin aria-hidden size={18} className="text-gold" />{site.location}</p>
          </Reveal>
        </div>
      </div>
      <Reveal className="wrap mt-24 text-center">
        <p className="font-display text-3xl uppercase md:text-5xl">{site.statement}</p>
      </Reveal>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="wrap">
        <Heading sub={expertiseIntro}>The art<br />of hair.</Heading>
        <ol className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((s, i) => (
            <li key={s.title} className={i % 3 === 1 ? "lg:translate-y-12" : ""}>
              <Reveal delay={(i % 3) * 0.1}>
                <article className="group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={s.image} alt={`Demo placeholder artwork for ${s.title}`} width={800} height={1100} loading="lazy" decoding="async" className="tile-img" />
                  </div>
                  <span className="mt-5 block h-px w-10 bg-gold transition-all duration-500 group-hover:w-full" />
                  <p className="eyebrow mt-4">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-display text-3xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Heading>Experience that<br />makes the difference.</Heading>
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {timeline.map((t, i) => (
            <li key={t.year}>
              <Reveal delay={i * 0.15} className="border-l border-line pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
                <p className="font-display text-6xl text-gold">{t.year}</p>
                <h3 className="mt-3 text-sm uppercase tracking-[0.2em]">{t.title}</h3>
                <p className="mt-3 max-w-xs text-sm text-muted">{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
