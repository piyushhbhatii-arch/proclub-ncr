import type { Metadata } from "next";
import CategoryListing from "@/components/property/CategoryListing";

export const metadata: Metadata = {
  title: "Commercial Property in Greater Noida",
  description:
    "Leased-income shops, offices and retail spaces in Greater Noida's high-footfall belts. Assured-rental commercial investments with Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default function CommercialPage() {
  return (
    <CategoryListing
      category="commercial"
      eyebrow="Commercial Spaces"
      title="Retail and offices where footfall is real"
      lede="Leased-income shops and office units in Greater Noida's busiest markets — where retail vacancy is famously low."
      image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
      heading="commercial listings"
      crumbLabel="Commercial"
      intro="Commercial property is a discipline of its own — footfall, catchment, tenant quality and lease structure matter far more than aesthetics. We focus on income-producing assets in proven belts like the Alpha Commercial market, so your capital earns from day one."
    />
  );
}
