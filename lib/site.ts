/**
 * Central brand + contact configuration for Pro Club NCR.
 *
 * >>> EDIT THE VALUES MARKED "REPLACE" WITH YOUR REAL DETAILS. <<<
 * Everything across the site (nav, footer, contact page, WhatsApp / call
 * buttons, schema.org SEO) reads from this one file, so you only change
 * information here.
 */

export const site = {
  name: "Pro Club NCR",
  legalName: "Pro Club NCR Real Estate",
  tagline: "Greater Noida, Redefined.",
  description:
    "Pro Club NCR is a premium real estate consultancy in Greater Noida specialising in independent houses, villas, plots, commercial, industrial and agricultural land for discerning buyers, NRIs and investors.",

  // ── Contact ─────────────────────────────────────────────
  phone: "+91 98998 71984",
  whatsapp: "+91 98998 71948",
  email: "proclubncr@gmail.com",
  emailSales: "proclubncr@gmail.com",

  address: {
    line1: "Property Club",
    line2: "Alpha 1, Kasana Tower",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    pincode: "201310",
    country: "India",
  },

  // Google Maps embed query for the office location.
  mapQuery: "Kasana+Tower+Alpha+1+Greater+Noida+Uttar+Pradesh",

  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 7:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],

  // RERA registration — intentionally omitted for now.
  rera: null as { number: string; authority: string; url: string } | null,

  // ── Social ──────────────────────────────────────────────
  // Only channels that exist are shown; empty strings are filtered out.
  social: {
    instagram: "https://www.instagram.com/propertyclubncr/",
    facebook: "",
    youtube: "",
    linkedin: "",
  },

  // ── Trust metrics (shown in counters) ───────────────────
  stats: {
    yearsExperience: 14,
    happyClients: 3200,
    propertiesSold: 1850,
    googleRating: 4.9,
    googleReviews: 640,
  },

  url: "https://www.proclubncr.com",
} as const;

export type NavChild = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Properties",
    href: "/properties",
    children: [
      { label: "All Listings", href: "/properties", note: "Every verified property" },
      { label: "Independent Houses", href: "/independent-houses", note: "Kothis & villas" },
      { label: "Commercial", href: "/commercial", note: "Shops, offices & retail" },
      { label: "Industrial Land", href: "/industrial-land", note: "Plots & sheds" },
      { label: "Agricultural Land", href: "/agricultural-land", note: "Farm & green belt" },
      { label: "Farmhouses", href: "/farmhouses", note: "Weekend estates" },
    ],
  },
  {
    label: "Locations",
    href: "/areas",
    children: [
      { label: "Areas We Serve", href: "/areas", note: "Every Greater Noida sector" },
      { label: "Greek Sectors", href: "/areas#greek", note: "Alpha, Beta, Gamma, Delta…" },
      { label: "Numbered Sectors", href: "/areas#numbered", note: "Sector 2, 16, 36…" },
      { label: "Townships", href: "/areas#townships", note: "NTPC, NSG & more" },
    ],
  },
  {
    label: "Invest",
    href: "/investment",
    children: [
      { label: "Investment Opportunities", href: "/investment", note: "Curated high-yield picks" },
      { label: "EMI Calculator", href: "/tools/emi-calculator", note: "Plan your finance" },
      { label: "Property Search", href: "/search", note: "Advanced filters" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
