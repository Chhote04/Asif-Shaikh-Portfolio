import { useEffect, useState, type FormEvent } from "react";
import { AtSign, Mail, MapPin, MessageCircle } from "lucide-react";
import { nav, services, site } from "../config";
import { goTo, validMobile, waReady, waUrl } from "../lib";
import { Button, Heading } from "./ui";

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

function Links() {
  const items = [
    { icon: AtSign, label: "Instagram", href: site.instagramUrl },
    { icon: MessageCircle, label: "WhatsApp", href: waReady ? waUrl(`Hello ${site.artistName}, I would like to book an appointment.`) : "" },
    { icon: Mail, label: "Email", href: site.email && `mailto:${site.email}` },
    { icon: MapPin, label: "Google Maps", href: site.googleMapsUrl },
  ];
  return (
    <ul className="space-y-3 text-sm">
      {items.map(({ icon: Icon, label, href }) => (
        <li key={label} className="flex items-center gap-3">
          <Icon aria-hidden size={18} className="text-gold" />
          {href ? <a href={href} target="_blank" rel="noreferrer" className="hover:text-gold">{label}</a>
            : <span className="text-muted">{label}: coming soon</span>}
        </li>
      ))}
    </ul>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ message: string; url: string } | null>(null);

  const [minDate, setMinDate] = useState<string>();
  useEffect(() => setMinDate(today()), []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const err: Record<string, string> = {};
    if (d.name.trim().length < 2) err.name = "Please enter your full name.";
    if (!validMobile(d.mobile)) err.mobile = "Enter a valid 10-digit mobile number.";
    if (!d.service) err.service = "Please select a service.";
    if (!d.date) err.date = "Please choose a preferred date.";
    else if (d.date < today()) err.date = "Choose today or a later date.";
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) { setResult(null); (form.elements.namedItem(first) as HTMLElement).focus(); return; }

    const message = [
      `*Appointment enquiry for ${site.artistName}*`,
      `Name: ${d.name.trim()}`, `Mobile: ${d.mobile.trim()}`, `Service: ${d.service}`,
      `Preferred date: ${d.date.split("-").reverse().join("/")}`,
      d.message.trim() && `Message: ${d.message.trim()}`,
    ].filter(Boolean).join("\n");
    const url = waReady ? waUrl(message) : "";
    if (url) window.open(url, "_blank", "noopener");
    setResult({ message, url });
  };

  const field = (name: string, label: string, control: (p: object) => React.ReactNode) => (
    <div>
      <label htmlFor={name} className="eyebrow !text-muted">{label}</label>
      {control({ id: name, name, className: "input", "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-err` : undefined })}
      {errors[name] && <p id={`${name}-err`} role="alert" className="mt-1 text-sm text-gold">{errors[name]}</p>}
    </div>
  );

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Heading sub="Your next hair transformation starts here.">Let’s create<br />your next look.</Heading>
          <address className="mt-12 not-italic">
            <p className="font-display text-3xl uppercase">{site.artistName}</p>
            <p className="text-muted">{site.profession}<br />{site.location}</p>
          </address>
          <div className="mt-8"><Links /></div>
        </div>
        <form noValidate onSubmit={submit} onChange={() => setResult(null)} className="space-y-7 lg:col-span-5 lg:col-start-8">
          {field("name", "Full name", (p) => <input {...p} autoComplete="name" />)}
          {field("mobile", "WhatsApp / mobile number", (p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" />)}
          {field("service", "Select service", (p) => (
            <select {...p} defaultValue=""><option value="" disabled>Choose a service</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
          ))}
          {field("date", "Preferred appointment date", (p) => <input {...p} type="date" min={minDate} />)}
          {field("message", "Additional message (optional)", (p) => <textarea {...p} rows={3} />)}
          <Button type="submit" className="w-full justify-center">{waReady ? "Send enquiry on WhatsApp" : "Prepare my enquiry"}</Button>
          {result && (
            <div role="status" className="border border-gold p-5 text-sm">
              {result.url ? (
                <p>This is an enquiry, not a confirmed booking. Press send in WhatsApp to deliver it. <a className="text-gold underline" href={result.url} target="_blank" rel="noreferrer">Open WhatsApp</a> if it did not open.</p>
              ) : (
                <>
                  <p className="text-gold">WhatsApp booking is not set up yet, so nothing has been sent.</p>
                  <pre className="mt-3 whitespace-pre-wrap break-words font-sans">{result.message}</pre>
                  <button type="button" className="mt-3 py-2 underline" onClick={() => navigator.clipboard?.writeText(result.message)}>Copy message</button>
                </>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl uppercase">{site.artistName}</p>
          <p className="eyebrow">Hair Artist</p>
          <p className="mt-4 font-display text-xl italic">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 self-start">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} className="py-2 text-sm hover:text-gold" onClick={(e) => { e.preventDefault(); goTo(id); }}>{l}</a>)}
        </nav>
        <div><Links /><p className="mt-4 text-sm text-muted">{site.location}</p></div>
      </div>
      <p suppressHydrationWarning className="wrap mt-10 text-xs text-muted">© {new Date().getFullYear()} {site.artistName}</p>
    </footer>
  );
}
