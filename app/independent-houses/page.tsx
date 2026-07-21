import type { Metadata } from "next";
import CategoryListing from "@/components/property/CategoryListing";

export const metadata: Metadata = {
  title: "Independent Houses & Kothis in Greater Noida",
  description:
    "Buy independent houses, kothis and villas across Greater Noida's Greek sectors, numbered sectors and prestige colonies like Swarna Nagari with Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default function IndependentHousesPage() {
  return (
    <CategoryListing
      category="independent-house"
      eyebrow="Independent Houses"
      title="A home with its own gate, roof and sky"
      lede="Kothis and independent houses across every sector of Greater Noida — the last great luxury the NCR still offers."
      image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
      heading="independent houses"
      crumbLabel="Independent Houses"
      intro="From the founding Greek sectors to the marquee plots of Swarna Nagari, an independent house in Greater Noida buys you something increasingly rare in the region: genuine space, privacy and a home that is entirely your own. We help you find the right one — and verify every paper before you commit."
    />
  );
}
