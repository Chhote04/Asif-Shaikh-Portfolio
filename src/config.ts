/** Everything editable lives here. */
export const WHATSAPP_NUMBER = "917974350591"; // country code + number, digits only, e.g. 91XXXXXXXXXX

export const site = {
  artistName: "Asif Shaikh",
  profession: "Professional Hair Artist",
  location: "Gwalior, Madhya Pradesh",
  experienceYears: 7,
  lakmeYears: 2,
  tagline: "Your Hair. Your Signature.",
  statement: "7 years of creativity. A lifetime of confidence.",
  heroText: "Creating beautiful transformations through creativity, precision and seven years of professional experience.",
  whatsappNumber:  "7974350591",
  instagramUrl: "https://instagram.com/asif_shaikh_8819",
  email: "",
  googleMapsUrl: "",
  heroImage: "/images/asif-shaikh-hair-artist-gwalior.png",
  aboutImage: "/images/asif-shaikh-professional-hair-stylist.png",
  
};

export const nav = [
  ["home", "Home"], ["about", "About"], ["expertise", "Expertise"],
  ["portfolio", "Portfolio"], ["contact", "Contact"],
] as const;

export const about = {
  lead: "Hair is more than appearance. It is a form of self-expression.",
  body: [
    "As a professional hair stylist in Gwalior, Asif shapes each look around the person wearing it.",
    "With 7 years of professional experience in the hair and beauty industry, Asif Shaikh brings creativity, technical precision and passion to every hairstyle.",
    "Having worked at Lakmé Beauty for the last 2 years, he continues to refine his professional expertise and create beautiful hair transformations.",
  ],
};

export const expertiseIntro = "Asif Shaikh is a hair artist in Gwalior working across haircuts, colour and styling.";

// export const expertise = [
//   { title: "Haircuts & Layers", text: "Precision women's haircut in Gwalior with modern layers and personalised looks.", image: "/demo/demo-haircuts-1.svg" },
//   { title: "Hair Colour", text: "Work with a hair colour specialist in Gwalior on professional techniques and customised shades.", image: "/demo/demo-colour-1.svg" },
//   { title: "Balayage & Highlights", text: "Balayage in Gwalior with dimensional colour, natural blending and modern highlights.", image: "/demo/demo-balayage-1.svg" },
//   { title: "Bridal Hairstyling", text: "A bridal hairstylist in Gwalior for elegant wedding and special-occasion hairstyles.", image: "/demo/demo-bridal-1.svg" },
//   { title: "Hair Treatments", text: "Professional hair-care and treatment services.", image: "/demo/demo-treatment-1.svg" },
//   { title: "Party & Event Styling", text: "Beautiful looks for celebrations and occasions.", image: "/demo/demo-styling-1.svg" },
// ];

export const expertise = [
  {
    title: "Haircuts & Layers",
    text: "Precision women's haircut in Gwalior with modern layers and personalised looks.",
    image: "/demo/demo-haircuts-1.webp",
  },
  {
    title: "Hair Colour",
    text: "Work with a hair colour specialist in Gwalior on professional techniques and customised shades.",
    image: "/demo/demo-colour-1.webp",
  },
  {
    title: "Balayage & Highlights",
    text: "Balayage in Gwalior with dimensional colour, natural blending and modern highlights.",
    image: "/demo/demo-balayage-1.webp",
  },
  {
    title: "Bridal Hairstyling",
    text: "A bridal hairstylist in Gwalior for elegant wedding and special-occasion hairstyles.",
    image: "/demo/demo-bridal-1.webp",
  },
  {
    title: "Hair Treatments",
    text: "Professional hair-care and treatment services.",
    image: "/demo/demo-treatment-1.webp",
  },
  {
    title: "Party & Event Styling",
    text: "Beautiful looks for celebrations and occasions.",
    image: "/demo/demo-styling-1.webp",
  },
];


export const categories = ["All", "Haircuts", "Hair Colour", "Balayage", "Bridal", "Styling"] as const;
export type Category = Exclude<(typeof categories)[number], "All">;

export interface Work { src: string; category: Category; title: string; alt: string; demo: boolean; width?: number; height?: number }

/** Replace with real photos: put files in public/work/, change src/title/alt and set demo: false. */
// export const portfolio: Work[] = ([
//   ["haircuts-1", "Haircuts"], ["colour-2", "Hair Colour"], ["balayage-1", "Balayage"], ["bridal-2", "Bridal"],
//   ["styling-1", "Styling"], ["haircuts-2", "Haircuts"], ["bridal-1", "Bridal"], ["colour-1", "Hair Colour"],
//   ["balayage-2", "Balayage"], ["styling-2", "Styling"],
// ] as [string, Category][]).map(([f, category]) => ({
//   src: `/demo/demo-${f}.svg`, height: f.endsWith("-1") ? 1100 : 800, category, width: 800, title: `${category} (demo)`,
//   alt: `Demo placeholder artwork for the ${category} category`, demo: true,
// }));

export const portfolio: Work[] = ([
  ["haircuts-1", "Haircuts"],
  ["colour-2", "Hair Colour"],
  ["balayage-1", "Balayage"],
  ["bridal-2", "Bridal"],
  ["styling-1", "Styling"],
  ["haircuts-2", "Haircuts"],
  ["bridal-1", "Bridal"],
  ["colour-1", "Hair Colour"],
  ["balayage-2", "Balayage"],
  ["styling-2", "Styling"],
] as [string, Category][]).map(([f, category]) => ({
  src: `/demo/demo-${f}.webp`,
  height: f.endsWith("-1") ? 1100 : 800,
  category,
  width: 800,
  title: `${category} (demo)`,
  alt: `Demo hairstyle artwork for ${category}`,
  demo: true,
}));


export const timeline = [
  { year: "2019", title: "Professional journey begins", text: "Seven-year career experience, with exact employment dates to be confirmed." },
  { year: "2024", title: "Lakmé Beauty", text: "Started working at Lakmé Beauty, where he has continued developing his professional skills." },
  { year: "Present", title: "Hair Artist", text: "Creating personalised hairstyles and professional hair transformations." },
];

/** Replace with genuine client reviews (with permission) and set demo: false. */
export const testimonials = [
  { quote: "Sample review: describe the haircut, the consultation and how the client felt afterwards.", name: "Client name", service: "Haircut & Styling", demo: true },
  { quote: "Sample review: describe the shade requested, the result and how it wore over the following weeks.", name: "Client name", service: "Hair Colour", demo: true },
  { quote: "Sample review: describe the occasion, the bridal look and how well it held through the day.", name: "Client name", service: "Bridal Hairstyle", demo: true },
];

export const services = ["Haircut & Styling", "Hair Colour", "Balayage & Highlights", "Bridal Hairstyle", "Hair Treatment", "Party Hairstyle"];
