/** Shared content model for Pro Club NCR. */

export type PropertyCategory =
  | "independent-house"
  | "villa"
  | "builder-floor"
  | "plot"
  | "agricultural-land"
  | "industrial-land"
  | "commercial"
  | "warehouse"
  | "farmhouse"
  | "institutional-land";

export type Purpose = "buy" | "rent" | "invest";

export type PropertyStatus =
  | "ready-to-move"
  | "under-construction"
  | "new-launch"
  | "resale";

export type Facing =
  | "North"
  | "South"
  | "East"
  | "West"
  | "North-East"
  | "North-West"
  | "South-East"
  | "South-West";

export interface Property {
  slug: string;
  title: string;
  category: PropertyCategory;
  categoryLabel: string;
  purpose: Purpose;
  price: number; // in INR
  priceLabel?: string; // override e.g. "On Request"
  pricePerLabel?: string; // e.g. "₹85,000 / sq.yd"
  status: PropertyStatus;
  featured?: boolean;

  // Location
  locality: string; // matches Locality.name
  localitySlug: string;
  address: string;
  mapQuery: string;

  // Specs
  areaValue: number;
  areaUnit: "sq.ft" | "sq.yd" | "sq.m" | "acre" | "bigha";
  plotValue?: number;
  plotUnit?: "sq.yd" | "sq.m" | "acre" | "bigha";
  bedrooms?: number;
  bathrooms?: number;
  facing?: Facing;
  floors?: number;
  possession?: string;
  furnishing?: "Unfurnished" | "Semi-Furnished" | "Furnished";

  // Media
  image: string; // primary
  gallery?: string[];

  // Copy
  tagline: string;
  description: string;
  highlights: string[];
  features: string[];
  amenities?: string[];
}

export interface Locality {
  slug: string;
  name: string;
  group: "greek" | "numbered" | "township" | "landmark";
  groupLabel: string;
  headline: string;
  overview: string;
  propertyTypes: string[];
  priceBand: string; // e.g. "₹1.6 Cr – ₹6 Cr"
  investmentPotential: "Emerging" | "Strong" | "Prime" | "Blue-chip";
  investmentNote: string;
  lifestyle: string;
  schools: string[];
  hospitals: string[];
  metro: string;
  connectivity: string[];
  landmarks: string[];
  image: string;
  mapQuery: string;
  featured?: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  initials: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string; // ISO
  readingTime: string;
  image: string;
  body: string[]; // paragraphs / simple markdown-ish
  tags: string[];
}
