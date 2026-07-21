import type { Metadata } from "next";
import CategoryListing from "@/components/property/CategoryListing";

export const metadata: Metadata = {
  title: "Farmhouses near Greater Noida & Yamuna Expressway",
  description:
    "Weekend farmhouses and green estates with pools and orchards along the Yamuna Expressway green belt near Greater Noida, curated by Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default function FarmhousesPage() {
  return (
    <CategoryListing
      category="farmhouse"
      eyebrow="Farmhouses"
      title="An hour from the city, a world away"
      lede="Private green estates with pools, orchards and lawns along the Yamuna Expressway belt — retreat and investment in one."
      image="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2000&auto=format&fit=crop"
      heading="farmhouses"
      crumbLabel="Farmhouses"
      intro="A farmhouse on the Yamuna Expressway green belt is both a weekend sanctuary and a shrewd hold on the airport corridor, with strong demand for events and short stays. We help you find estates with clean title, real infrastructure and genuine escape."
    />
  );
}
