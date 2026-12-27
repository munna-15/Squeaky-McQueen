export type SectionId = "hero" | "ticker" | "features" | "solutions" | "intro" | "standard" | "services" | "results" | "process" | "pricing" | "testimonials" | "faq" | "map" | "cta" | "contact";
type Img = { src: string; alt: string; width: number; height: number };
const img = (src: string, alt: string, width: number, height: number): Img => ({ src: `/images/${src}`, alt, width, height });

export const site = {
  url: "https://example.com", // replace with the live domain
  name: "Squeaky McQueen",
  shortName: "Squeaky McQueen",
  founder: "Siobhan",
  description:
    "Fully insured, DBS-checked and certified cleaning services across Worcester and Worcestershire.",
  phone: "07754 583168",
  email: "Squeakymcqueen@gmail.com",
  city: "Worcester",
  region: "Worcestershire",
  areas: [
    "Worcester",
    "Across Worcestershire",
    "45p/mile travel charge applies outside Worcester",
  ],
  hours: "Weekly, fortnightly and one-off cleans",
  social: [
    { icon: "facebook", label: "Facebook", href: "https://facebook.com" }, // replace with the page link
    { icon: "instagram", label: "Instagram", href: "https://instagram.com" }, // replace with the profile link
  ] as {
    icon: "instagram" | "facebook" | "tiktok";
    label: string;
    href: string;
  }[],
  map: {
    title: "Areas We Serve",
    text: "Worcester and across Worcestershire.",
    query: "Worcester, UK",
    zoom: 10,
  },
  theme: {
    fonts: { display: "madeforDisplay", body: "madeforText" } as const,
    colors: {
      bg: "#F4F3F1",
      surface: "#E6E5E3",
      text: "#232428",
      muted: "#5F6066",
      primary: "#36373C",
      accent: "#8A7436",
      book: "#8A7436",
      border: "#D5D3CD",
      overlay: "#1B1B1E",
    },
  },
  order: [
    "hero",
    "services",
    "features",
    "pricing",
    "process",
    "standard",
    "faq",
    "cta",
    "contact",
  ] as SectionId[],
  footer: {
    tagline: "Royal care for every home.",
    linksTitle: "Explore",
    servicesTitle: "Services",
    contactTitle: "Contact",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "January Offer", href: "#offer" },
    { label: "Add-Ons", href: "#addons" },
    { label: "FAQ", href: "#faq" },
    { label: "Get a Quote", href: "#contact" },
  ],
  cta: {
    book: "Book Now",
    quote: "Claim 10% Off January Clean",
    href: "#contact",
  },
  logo: img("mark.png", "Squeaky McQueen logo", 240, 240),
  brand: {
    monogram: "SM",
    line1: "SQUEAKY MCQUEEN",
    line2: "CLEANING SERVICES",
  },
  mark: img("mark.png", "Squeaky McQueen mark", 240, 240),
  hero: {
    eyebrow: "✨ 10% Off January Deep Cleans",
    title: "Worcestershire’s “Queen of Clean”",
    subtitle: "Spotless Homes, Done Right.",
    text: "Fully insured, DBS-checked and certified cleaning across Worcester and Worcestershire.",
    badges: ["Fully Insured", "DBS Checked", "Certified CP"],
    image: img("hero.jpeg", "A freshly cleaned home", 1920, 1000),
  },
  ticker: [
    "10% Off January Deep Cleans",
    "Weekly & Fortnightly Cleans",
    "End of Tenancy",
    "Steam Cleaning",
    "Decluttering",
  ],
  features: [
    {
      icon: "check",
      title: "Free Quote",
      text: "Tell us about your home and the clean you need, and ask for your free quote.",
    },
    {
      icon: "shield",
      title: "Fully Insured",
      text: "Peace of mind while we work in your home.",
    },
    {
      icon: "verified",
      title: "DBS Checked",
      text: "Know who you are welcoming through your door.",
    },
    {
      icon: "pin",
      title: "Local to Worcestershire",
      text: "Serving Worcester and the surrounding towns.",
    },
  ] as {
    icon: "verified" | "check" | "pin" | "shield";
    title: string;
    text: string;
  }[],
  stats: [
    ["5★", "rated in Worcestershire"],
    ["10%", "off January deep cleans"],
    ["£22", "per hour, standard cleaning"],
  ],
  solutions: {
    title: "",
    text: "",
    cards: [] as {
      icon: "home" | "building";
      title: string;
      text: string;
      button: string;
      points: string[];
    }[],
  },
  intro: {
    title: "Professional Cleaning Designed Around Your Schedule",
    text: "Whether you manage a city hall or a family home, we plan recurring, deep, move-in/move-out and post-construction cleaning around your property and expectations.",
    button: "Discover Our Services",
    image: img("intro.jpg", "Detail cleaning in progress", 1000, 1000),
  },
  standard: {
    title: "Meet Siobhan",
    heading: "Royal Attention to Detail, in Every Home",
    paragraphs: [
      "Led by Siobhan, Squeaky McQueen brings royal attention to detail, reliability, and peace of mind to busy families across Worcestershire.",
      "Fully insured, DBS-checked, and certified so you always know your home is in safe hands.",
    ],
    images: [
      img("about/1.jpg", "Siobhan", 1200, 1200),
      img("about/2.jpeg", "Cleaned kitchen", 800, 640),
      img("about/3.jpg", "Cleaned bathroom", 800, 640),
    ],
  },
  services: {
    title: "Cleaning Solutions for Every Home",
    items: [
      {
        title: "Regular Cleaning",
        text: "Standard Cleaning, weekly or fortnightly, at £22/hour.",
        image: img("services/1.jpeg", "Regular home cleaning", 800, 600),
      },
      {
        title: "End of Tenancy",
        text: "Full inspection-ready cleans for tenants, landlords and letting agents.",
        image: img("services/2.jpeg", "End of tenancy clean", 800, 600),
      },
      {
        title: "Steam Cleaning",
        text: "Deep sanitisation for upholstery, tiles and hard surfaces. From £30+.",
        image: img("services/3.jpeg", "Steam cleaning", 800, 600),
      },
      {
        title: "Decluttering & Organising",
        text: "A judgment-free space reset and organising. £25/hr.",
        image: img("services/4.jpeg", "Organised room", 800, 600),
      },
    ],
  },
  results: {
    title: "Real Results: An Inside Look at Our Work",
    text: "From residential deep cleaning to facility maintenance, our work reflects the care and consistency behind our name.",
    button: "Request a Walkthrough",
    images: [1, 2, 3].map((n) =>
      img(`results/${n}.jpg`, `Cleaning result ${n}`, 700, 990),
    ),
  },
  process: {
    title: "Popular Add-Ons",
    steps: [
      { title: "Professional Oven Cleaning", text: "£60 – £100" },
      { title: "Steam Cleaning Add-On", text: "From £30+" },
      { title: "Decluttering Session", text: "£25/hr" },
    ],
  },
  pricing: {
    title: "New Year, Fresh Home",
    text: "10% OFF January Deep Cleans (By Free Quote)",
    plans: ["1", "2", "3", "4"].map((n) => ({
      name: `${n}-Bedroom Home`,
      price: "10% OFF",
      text: "Priced by Free Quote",
      popular: n === "3",
    })),
  },
  // Add real client quotes only. The section stays hidden while this list is empty.
  testimonials: {
    title: "What Clients Say",
    items: [] as { quote: string; name: string }[],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Which areas do you cover?",
        a: "Worcester and all surrounding Worcestershire towns (45p/mile travel applies outside Worcester).",
      },
      {
        q: "Are you insured and DBS checked?",
        a: "Yes, Squeaky McQueen is fully insured, DBS checked, and certified.",
      },
      {
        q: "How do I secure my January 10% off booking?",
        a: "Simply submit a quote request below and ask for the January offer. We price your Deep Clean with a free quote.",
      },
      {
        q: "Do you offer regular weekly or fortnightly cleans?",
        a: "Yes! Standard cleans are £22/hour, and Deep Cleans (including our 10% off January offer) are priced via a fast, free quote tailored to your home.",
      },
    ],
  },
  finalCta: {
    title: "Ready for a Fresh, Spotless Home?",
    text: "Call or text Siobhan, or request your free quote today.",
    button: "Request My Free Quote",
    image: img("cta.jpg", "Bright clean living room", 1920, 900),
  },
  contact: {
    title: "Request Your Free Quote",
    intro: "Call, text, email or send the form.",
    info: { phone: "Call or WhatsApp", email: "Email us", hours: "Scheduling" },
    labels: {
      name: "Full Name",
      phone: "Phone Number",
      email: "Email",
      area: "Postcode / Town (Worcestershire)",
      service: "Service Type",
      size: "Property Size",
      message: "Notes",
    },
    services: [
      "January 10% Off Deep Clean (1-4 Bed)",
      "Weekly/Fortnightly Regular Clean",
      "End of Tenancy Clean",
      "Oven / Steam Cleaning",
      "Decluttering",
    ],
    sizes: ["1 Bed", "2 Bed", "3 Bed", "4+ Bed"],
    submit: "Request My Free Quote",
    sending: "Sending…",
    success: "Thank you. Your quote request has been sent.",
    error: "Your request was not sent. Please call or email us instead.",
    invalid:
      "Enter your name, phone number, a valid email and your postcode or town.",
  },
};
