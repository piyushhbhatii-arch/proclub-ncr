import type { PropertyCategory, Service, Testimonial, TeamMember } from "@/lib/types";
import testimonialsData from "@/data/testimonials.json";
import teamData from "@/data/team.json";

// Editable via the admin CMS (stored in data/*.json).
export const testimonials = testimonialsData as unknown as Testimonial[];

export const services: Service[] = [
  {
    title: "Curated Property Advisory",
    description:
      "A hand-picked shortlist matched to your life and budget — not a database dump. We show you fewer, better homes.",
    icon: "Gem",
  },
  {
    title: "Legal & Title Diligence",
    description:
      "Every title, mutation and encumbrance verified before you commit. We surface the risks other agents hope you won't ask about.",
    icon: "ScrollText",
  },
  {
    title: "Home Loan Assistance",
    description:
      "Pre-approved offers from leading banks, paperwork handled end-to-end, and honest guidance on what you should actually borrow.",
    icon: "Landmark",
  },
  {
    title: "Investment Advisory",
    description:
      "Corridor-level intelligence on the Yamuna Expressway, airport and metro belts — so your capital compounds where growth is real.",
    icon: "TrendingUp",
  },
  {
    title: "NRI Desk",
    description:
      "Video walkthroughs, POA guidance, remote registry support and FEMA-aware structuring for buyers investing from abroad.",
    icon: "Globe",
  },
  {
    title: "Professional Photography",
    description:
      "Every listing we represent is shot properly — because a serious home deserves to be seen the way it deserves.",
    icon: "Camera",
  },
];

export const whyChooseUs = [
  {
    title: "We show you fewer, better homes",
    body: "No spray-and-pray listings. We pre-vet every property so your weekends aren't spent on dead ends.",
  },
  {
    title: "Off-market access",
    body: "Fourteen years in Greater Noida means owners call us first. You see homes before they ever go public.",
  },
  {
    title: "Honesty that costs us deals",
    body: "We will talk you out of a bad buy. That's precisely why our clients — and their families — keep coming back.",
  },
  {
    title: "End-to-end, under one roof",
    body: "Search, diligence, loan, registry and handover — one team, one point of contact, zero runaround.",
  },
];

export const trustMetrics = [
  { label: "Years in Greater Noida", value: 14, suffix: "+" },
  { label: "Families settled", value: 3200, suffix: "+" },
  { label: "Properties transacted", value: 1850, suffix: "+" },
  { label: "Google rating", value: 4.9, suffix: "★", decimals: 1 },
];

export const trustPillars = [
  "RERA-guided transactions",
  "Verified, title-checked listings",
  "Professional photography",
  "Legal assistance",
  "Home-loan assistance",
  "Investment advisory",
  "Accompanied site visits",
  "Transparent pricing",
];

export const awards = [
  { year: "2024", title: "Greater Noida Realty Advisor of the Year", org: "NCR Property Excellence" },
  { year: "2023", title: "Best Independent-Home Consultancy", org: "Realty+ North" },
  { year: "2023", title: "Customer Trust Award", org: "Google Reviews · 4.9★" },
  { year: "2022", title: "Excellence in NRI Advisory", org: "India Realty Forum" },
];

export const categories: {
  slug: PropertyCategory | "investment";
  label: string;
  href: string;
  blurb: string;
  image: string;
}[] = [
  {
    slug: "independent-house",
    label: "Independent Houses",
    href: "/independent-houses",
    blurb: "Kothis & family homes across every sector.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "villa",
    label: "Villas",
    href: "/properties?type=villa",
    blurb: "Golf-facing and gated luxury villas.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "builder-floor",
    label: "Builder Floors",
    href: "/properties?type=builder-floor",
    blurb: "Independent floors with private entry.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "plot",
    label: "Plots",
    href: "/properties?type=plot",
    blurb: "GNIDA-planned freehold plots.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "commercial",
    label: "Commercial",
    href: "/commercial",
    blurb: "Retail, offices & leased-income assets.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "industrial-land",
    label: "Industrial Land",
    href: "/industrial-land",
    blurb: "Ecotech plots on the freight corridor.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "agricultural-land",
    label: "Agricultural Land",
    href: "/agricultural-land",
    blurb: "Green-belt land on the airport axis.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "farmhouse",
    label: "Farmhouses",
    href: "/farmhouses",
    blurb: "Weekend estates with pools & orchards.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
  },
];

export const team = teamData as unknown as TeamMember[];
