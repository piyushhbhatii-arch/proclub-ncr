import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import BlogCard from "@/components/blog/BlogCard";
import { getPosts } from "@/lib/store.server";

export const metadata: Metadata = {
  title: "Blog — Greater Noida Property Insights",
  description:
    "Buying guides, investment tips and market trends for Greater Noida real estate — independent houses, land, NRI buying and the airport corridor, from Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;
  const fDate = new Date(featured.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the ground in Greater Noida"
        lede="Honest buying guides, investment tips and market reads — written from the field, not the spreadsheet."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Blog" }]}
      />

      <section className="bg-background py-16">
        <Container>
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-md border border-border bg-surface lg:grid-cols-2"
          >
            <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="eyebrow text-gold">{featured.category} · Featured</span>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground transition-colors group-hover:text-gold sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-muted">{featured.excerpt}</p>
              <p className="mt-4 text-xs text-muted-2">
                {fDate} · {featured.readingTime}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Grid */}
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
