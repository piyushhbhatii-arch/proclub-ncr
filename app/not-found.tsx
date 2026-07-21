import Link from "next/link";
import { Home, Search } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-charcoal text-[#f7f4ef]">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative text-center">
        <p className="font-serif text-[clamp(6rem,20vw,14rem)] leading-none text-gold-soft/90">404</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl">This address doesn&rsquo;t exist — yet</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">
          The page you&rsquo;re looking for has moved or was never here. But the home you&rsquo;re looking for probably is.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" variant="gold" size="lg">
            <Home className="h-4 w-4" /> Back home
          </ButtonLink>
          <ButtonLink href="/properties" variant="outline" size="lg" className="border-white/30 text-white hover:border-gold hover:text-gold">
            <Search className="h-4 w-4" /> Browse properties
          </ButtonLink>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/50">
          <Link href="/areas" className="hover:text-gold">Areas we serve</Link>
          <Link href="/investment" className="hover:text-gold">Investment</Link>
          <Link href="/about" className="hover:text-gold">About</Link>
          <Link href="/contact" className="hover:text-gold">Contact</Link>
        </div>
      </Container>
    </section>
  );
}
