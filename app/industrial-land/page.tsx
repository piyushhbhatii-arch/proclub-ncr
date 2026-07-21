import type { Metadata } from "next";
import CategoryListing from "@/components/property/CategoryListing";

export const metadata: Metadata = {
  title: "Industrial Land & Warehouses in Greater Noida",
  description:
    "Ecotech industrial plots, sheds and warehouses on Greater Noida's freight and airport-cargo corridors. Lease and built-to-suit ready, with Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default function IndustrialLandPage() {
  return (
    <CategoryListing
      category="industrial-land"
      eyebrow="Industrial Land"
      title="Plug into the manufacturing corridor"
      lede="Ecotech plots and sheds at the junction of the freight corridors and the Jewar airport cargo ecosystem."
      image="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2000&auto=format&fit=crop"
      heading="industrial assets"
      crumbLabel="Industrial Land"
      intro="Greater Noida sits at the intersection of the Eastern and Western Dedicated Freight Corridors, the expressway network and the upcoming Jewar airport cargo hub — a rare concentration of logistics advantages. Industrial plots here monetise through lease, built-to-suit warehousing or a straightforward hold."
    />
  );
}
