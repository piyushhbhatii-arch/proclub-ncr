import type { Metadata } from "next";
import CategoryListing from "@/components/property/CategoryListing";

export const metadata: Metadata = {
  title: "Agricultural Land in Greater Noida & Yamuna Expressway",
  description:
    "Clear-title agricultural land along the Yamuna Expressway and Noida International Airport corridor — India's fastest-appreciating land belt, with Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default function AgriculturalLandPage() {
  return (
    <CategoryListing
      category="agricultural-land"
      eyebrow="Agricultural Land"
      title="Land on the map that's being redrawn"
      lede="Fertile, clear-title parcels along the Yamuna Expressway and airport corridor — the region's highest long-term upside."
      image="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000&auto=format&fit=crop"
      heading="land parcels"
      crumbLabel="Agricultural Land"
      intro="The Noida International Airport, Film City and the Medical Device Park have transformed the land belt south of Greater Noida. Agricultural parcels here have re-rated significantly — but title, access and land-use trajectory make or break the investment. We buy parcel by parcel, with full diligence."
    />
  );
}
