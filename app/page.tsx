import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import Categories from "@/components/home/Categories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Stats from "@/components/home/Stats";
import AssetClasses from "@/components/home/AssetClasses";
import Investment from "@/components/home/Investment";
import Locations from "@/components/home/Locations";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import Awards from "@/components/home/Awards";
import FaqSection from "@/components/home/FaqSection";
import CTA from "@/components/home/CTA";
import { site } from "@/lib/site";
import { getTestimonials } from "@/lib/store.server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const testimonials = await getTestimonials();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    areaServed: "Greater Noida",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.stats.googleRating,
      reviewCount: site.stats.googleReviews,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <FeaturedProperties />
      <Categories />
      <WhyChooseUs />
      <Stats />
      <AssetClasses />
      <Investment />
      <Locations />
      <Services />
      <Testimonials testimonials={testimonials} />
      <Awards />
      <FaqSection />
      <CTA />
    </>
  );
}
