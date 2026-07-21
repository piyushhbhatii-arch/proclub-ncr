import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPosts } from "@/lib/store.server";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BlogCard from "@/components/blog/BlogCard";
import { ButtonLink } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.image], title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    description: post.excerpt,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative flex min-h-[56vh] items-end overflow-hidden bg-charcoal pb-12 pt-36">
        <Image src={post.image} alt={post.title} fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.category }]} invert />
          <span className="eyebrow mt-6 text-gold-soft">{post.category}</span>
          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-light leading-tight text-[#f7f4ef]">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-white/70">
            By {post.author} · {date} · {post.readingTime}
          </p>
        </Container>
      </section>

      {/* Body */}
      <article className="bg-background py-16">
        <Container className="max-w-3xl">
          <div className="space-y-6">
            {post.body.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-lg leading-relaxed text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-gold"
                    : "text-[16px] leading-relaxed text-muted"
                }
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-8">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                #{t}
              </span>
            ))}
          </div>

          <div className="mt-10 rounded-md border border-border bg-surface-2 p-8 text-center">
            <h2 className="font-serif text-2xl text-foreground">Thinking of buying or investing?</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Turn insight into action. Tell us what you&rsquo;re looking for and we&rsquo;ll bring you a shortlist worth your time.
            </p>
            <ButtonLink href="/contact" variant="gold" className="mt-6">
              Talk to an advisor
            </ButtonLink>
          </div>

          <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-soft">
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </Container>
      </article>

      {/* More */}
      <section className="bg-surface-2 py-16">
        <Container>
          <h2 className="font-serif text-3xl text-foreground">Keep reading</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
