/** Field schemas that drive the generic admin editor + validation.
 *  Client-safe (no fs). Keys map to files in /data. */

export type FieldType = "text" | "textarea" | "number" | "boolean" | "select" | "list" | "image" | "gallery";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
  help?: string;
  full?: boolean; // span full width in grid
};

export type CollectionSchema = {
  key: string;
  label: string;
  singular: string;
  idField: string;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  fields: Field[];
};

const categoryOptions = [
  "independent-house",
  "villa",
  "builder-floor",
  "plot",
  "agricultural-land",
  "industrial-land",
  "commercial",
  "warehouse",
  "farmhouse",
  "institutional-land",
];

export const schemas: Record<string, CollectionSchema> = {
  properties: {
    key: "properties",
    label: "Properties",
    singular: "Property",
    idField: "slug",
    titleField: "title",
    subtitleField: "locality",
    imageField: "image",
    fields: [
      { name: "slug", label: "Slug (unique id)", type: "text", help: "lowercase-with-dashes" },
      { name: "title", label: "Title", type: "text" },
      { name: "category", label: "Category", type: "select", options: categoryOptions },
      { name: "categoryLabel", label: "Category label", type: "text" },
      { name: "purpose", label: "Purpose", type: "select", options: ["buy", "rent", "invest"] },
      { name: "price", label: "Price (₹, number)", type: "number" },
      { name: "priceLabel", label: "Price label (override)", type: "text", help: "e.g. On Request" },
      { name: "pricePerLabel", label: "Price per unit label", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["ready-to-move", "under-construction", "new-launch", "resale"] },
      { name: "featured", label: "Featured on homepage", type: "boolean" },
      { name: "locality", label: "Locality name", type: "text" },
      { name: "localitySlug", label: "Locality slug", type: "text" },
      { name: "address", label: "Address", type: "text", full: true },
      { name: "mapQuery", label: "Google Maps query", type: "text", full: true },
      { name: "areaValue", label: "Area value", type: "number" },
      { name: "areaUnit", label: "Area unit", type: "select", options: ["sq.ft", "sq.yd", "sq.m", "acre", "bigha"] },
      { name: "plotValue", label: "Plot value", type: "number" },
      { name: "plotUnit", label: "Plot unit", type: "select", options: ["sq.yd", "sq.m", "acre", "bigha"] },
      { name: "bedrooms", label: "Bedrooms", type: "number" },
      { name: "bathrooms", label: "Bathrooms", type: "number" },
      { name: "facing", label: "Facing", type: "select", options: ["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"] },
      { name: "floors", label: "Floors", type: "number" },
      { name: "possession", label: "Possession", type: "text" },
      { name: "furnishing", label: "Furnishing", type: "select", options: ["Unfurnished", "Semi-Furnished", "Furnished"] },
      { name: "image", label: "Primary image", type: "image", full: true },
      { name: "gallery", label: "Gallery images", type: "gallery", full: true },
      { name: "tagline", label: "Tagline", type: "text", full: true },
      { name: "description", label: "Description", type: "textarea", full: true },
      { name: "highlights", label: "Highlights (one per line)", type: "list", full: true },
      { name: "features", label: "Features (one per line)", type: "list", full: true },
      { name: "amenities", label: "Amenities (one per line)", type: "list", full: true },
    ],
  },

  testimonials: {
    key: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    idField: "name",
    titleField: "name",
    subtitleField: "location",
    fields: [
      { name: "name", label: "Client name", type: "text" },
      { name: "initials", label: "Initials", type: "text" },
      { name: "role", label: "Role", type: "text" },
      { name: "location", label: "Location", type: "text" },
      { name: "rating", label: "Rating (1-5)", type: "number" },
      { name: "quote", label: "Quote", type: "textarea", full: true },
    ],
  },

  team: {
    key: "team",
    label: "Team",
    singular: "Team member",
    idField: "role",
    titleField: "name",
    subtitleField: "role",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "role", label: "Role (unique)", type: "text" },
      { name: "initials", label: "Initials", type: "text" },
      { name: "bio", label: "Bio", type: "textarea", full: true },
    ],
  },

  blog: {
    key: "blog",
    label: "Blog",
    singular: "Article",
    idField: "slug",
    titleField: "title",
    subtitleField: "category",
    imageField: "image",
    fields: [
      { name: "slug", label: "Slug", type: "text" },
      { name: "title", label: "Title", type: "text", full: true },
      { name: "category", label: "Category", type: "text" },
      { name: "author", label: "Author", type: "text" },
      { name: "date", label: "Date (YYYY-MM-DD)", type: "text" },
      { name: "readingTime", label: "Reading time", type: "text" },
      { name: "image", label: "Cover image", type: "image", full: true },
      { name: "excerpt", label: "Excerpt", type: "textarea", full: true },
      { name: "tags", label: "Tags (one per line)", type: "list", full: true },
      { name: "body", label: "Body (one paragraph per line)", type: "list", full: true },
    ],
  },

  localities: {
    key: "localities",
    label: "Localities",
    singular: "Locality",
    idField: "slug",
    titleField: "name",
    subtitleField: "groupLabel",
    imageField: "image",
    fields: [
      { name: "slug", label: "Slug", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "group", label: "Group", type: "select", options: ["greek", "numbered", "township", "landmark"] },
      { name: "groupLabel", label: "Group label", type: "text" },
      { name: "headline", label: "Headline", type: "text", full: true },
      { name: "overview", label: "Overview", type: "textarea", full: true },
      { name: "priceBand", label: "Price band", type: "text" },
      { name: "investmentPotential", label: "Investment potential", type: "select", options: ["Emerging", "Strong", "Prime", "Blue-chip"] },
      { name: "investmentNote", label: "Investment note", type: "textarea", full: true },
      { name: "lifestyle", label: "Lifestyle", type: "textarea", full: true },
      { name: "metro", label: "Metro", type: "text", full: true },
      { name: "mapQuery", label: "Map query", type: "text", full: true },
      { name: "image", label: "Image", type: "image", full: true },
      { name: "featured", label: "Featured", type: "boolean" },
      { name: "propertyTypes", label: "Property types (one per line)", type: "list", full: true },
      { name: "schools", label: "Schools (one per line)", type: "list", full: true },
      { name: "hospitals", label: "Hospitals (one per line)", type: "list", full: true },
      { name: "connectivity", label: "Connectivity (one per line)", type: "list", full: true },
      { name: "landmarks", label: "Landmarks (one per line)", type: "list", full: true },
    ],
  },
};

export const collectionList = Object.values(schemas);
