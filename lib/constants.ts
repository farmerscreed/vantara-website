// Single source of truth for site-wide content and config.
// Copy values are verbatim from the client brief (Vantara Brief.md).

export const SITE = {
  name: "Vantara International",
  legalName: "Vantara International Limited",
  tagline: "Smart Cities. Sustainable Living. Global Vision.",
  url: "https://vantarainternational.com",
  email: "info@vantarainternational.com",
  phone: "+234 901 388 8880",
  phoneRaw: "+2349013888880",
  location: "Port Harcourt, Rivers State, Nigeria",
  description:
    "Vantara International is a Port Harcourt building development company constructing homes in Primrose Estates, within New Port City, Eleme, Rivers State, Nigeria.",
} as const;

export const NAV_SECTIONS = [
  { id: "about", label: "About" },
  { id: "primerose", label: "Primrose" },
  { id: "smart-living", label: "Smart Living" },
  { id: "partnerships", label: "Partnerships" },
  { id: "contact", label: "Contact" },
] as const;

export const HERO = {
  tagline: SITE.tagline,
  cta: { label: "Discover Primrose Estates", href: "#primerose" },
  // Flip via env var or edit directly once public/videos/hero-video.mp4 exists.
  useVideo: process.env.NEXT_PUBLIC_USE_HERO_VIDEO === "true",
  videoSrc: "/videos/hero-video.mp4",
  stillSrc: "/images/hero-still.webp",
  stillFallback: "/images/hero-still.jpg",
} as const;

export const ABOUT = {
  eyebrow: "About Vantara",
  heading: "We build smart communities, at city scale.",
  body: [
    "Vantara International is a building development company focused on large-scale residential construction. We build modern, well-planned homes to approved designs and specifications — creating communities where people can live well.",
    "Our approach combines international best practices in urban planning with deep local expertise, enabling us to execute complex, multi-phase developments from concept through delivery.",
    "Headquartered in Port Harcourt, Nigeria, we work with landowners and city developers across the building lifecycle — costing, procurement, construction management and delivery of completed homes.",
  ],
  pillars: [
    {
      icon: "Building2",
      label: "Scale",
      subtext: "City-level developments, not single buildings",
    },
    {
      icon: "Cpu",
      label: "Technology",
      subtext: "Modern planning and building methods",
    },
    {
      icon: "Leaf",
      label: "Sustainability",
      subtext: "Efficient, well-ventilated homes built to last",
    },
    {
      icon: "Globe",
      label: "Global Vision",
      subtext: "International standards, local execution",
    },
  ],
} as const;

export const PRIMEROSE = {
  eyebrow: "Primrose Estates · New Port City",
  heading: "Our flagship development",
  body: [
    "Primrose Estates is a residential community within New Port City — a 1,000-hectare city development in Eleme, Rivers State, Nigeria, on land held by New Port City Development Limited. Vantara International is the building development partner, constructing the homes to New Port City's approved designs and standards.",
    "Primrose offers two home types: 2-bedroom flats in four-storey (G+3) buildings, and 3-bedroom maisonettes in seven-storey (G+6) buildings. Every home sits within Primrose, a landscaped residential community inside New Port City.",
  ],
  stats: [
    { display: "2", label: "Home types" },
    { display: "2-Bed", label: "Flats · G+3 buildings" },
    { display: "3-Bed", label: "Maisonettes · G+6 buildings" },
    { display: "1,000", label: "Hectare New Port City plan" },
  ],
  renders: [
    { src: "/images/render-01.webp", alt: "Primrose Estates — aerial view (artist's impression)", caption: "Aerial view · Artist's impression" },
    { src: "/images/render-02.webp", alt: "Primrose Estates — exterior (artist's impression)", caption: "Exterior · Artist's impression" },
    { src: "/images/render-03.webp", alt: "Primrose Estates — residential block (artist's impression)", caption: "Residential block · Artist's impression" },
    { src: "/images/render-04.webp", alt: "Primrose Estates — community view (artist's impression)", caption: "Community · Artist's impression" },
  ],
  context: {
    eyebrow: "Situated within New Port City",
    body: [
      "New Port City is a 1,000-hectare smart city development in Eleme, Rivers State — a public-private partnership between the Rivers State Government and Rainbow Heritage Group, supervised by the Greater Port Harcourt City Development Authority (GPHCDA).",
      "Positioned near the Onne Deep Sea Port, the Export Processing Zone and Port Harcourt International Airport, New Port City is planned as a self-sustaining urban centre with residential districts, commercial hubs, industrial parks and its own utilities.",
      "Primrose Estates is one of the residential communities within this master-planned city.",
    ],
  },
} as const;

export const SMART_LIVING = {
  eyebrow: "Estate Living",
  heading: "Planned for everyday living",
  body: "Primrose Estates is planned as a complete, landscaped community within New Port City. Final specifications follow New Port City's approved designs.",
  features: [
    {
      icon: "MapPin",
      title: "A Community Within the City",
      description: "Its own entrance, tree-lined streets and shared amenities, inside the wider New Port City plan.",
    },
    {
      icon: "Sun",
      title: "Power & Lighting",
      description:
        "Estate electricity and street lighting as part of New Port City's infrastructure plan.",
    },
    {
      icon: "Home",
      title: "Central Water",
      description:
        "A central water system with reticulation to every building, and planned drainage.",
    },
    {
      icon: "Camera",
      title: "Sports & Play",
      description:
        "Planned football, basketball and lawn tennis courts, and a children's play area.",
    },
    {
      icon: "Wifi",
      title: "Club House & Mart",
      description: "A planned club house and mart for residents.",
    },
  ],
} as const;

export const PARTNERSHIPS = {
  eyebrow: "Partnerships",
  heading: "Partner with us",
  body: [
    "Vantara International collaborates with technology providers, materials suppliers, construction firms, and investment groups who share our commitment to quality and innovation.",
    "Whether you supply smart home technology, building materials, renewable energy systems, or development capital — we welcome conversations about how we can build together.",
  ],
  interestAreas: [
    "Materials Supply",
    "Technology Partnership",
    "Investment",
    "Construction Services",
    "Other",
  ],
  submitLabel: "Submit Inquiry",
  successMessage:
    "Thank you. A member of our team will be in touch within 48 hours.",
} as const;

export const CONTACT = {
  eyebrow: "Get in Touch",
  heading: "Contact us",
  body: "Interested in a home at Primrose Estates, or in partnering with us? Call or WhatsApp us directly.",
} as const;
