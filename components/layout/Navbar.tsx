"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { primaryNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { ButtonLink } from "@/components/ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[900] transition-all duration-500",
          solid
            ? "glass border-b border-border/60 py-3 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.4)]"
            : "border-b border-transparent py-5"
        )}
        onMouseLeave={() => setActive(null)}
      >
        <Container className="flex items-center justify-between">
          <Logo invert={!solid} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div key={item.label} onMouseEnter={() => setActive(item.children ? item.label : null)}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors",
                      solid ? "text-foreground hover:text-gold" : "text-white/85 hover:text-white",
                      isActive && "text-gold"
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <span className={cn("ml-1 inline-block text-[10px] transition-transform", active === item.label && "rotate-180")}>
                        ▾
                      </span>
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle className={cn(!solid && "border-white/25 text-white hover:border-gold hover:text-gold")} />
            <ButtonLink href="/contact" variant={solid ? "primary" : "light"} size="sm" className="hidden sm:inline-flex">
              Book a Visit <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                solid ? "border-foreground/15 text-foreground" : "border-white/25 text-white"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>

        {/* Mega menu */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute inset-x-0 top-full hidden lg:block"
            >
              <Container>
                <div className="glass mt-2 grid grid-cols-2 gap-1 rounded-md border border-border/60 p-3 shadow-[var(--shadow-lift)]">
                  {primaryNav
                    .find((i) => i.label === active)
                    ?.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="group flex items-center justify-between rounded-sm px-4 py-3 transition-colors hover:bg-gold-tint"
                      >
                        <span>
                          <span className="block text-sm font-semibold text-foreground group-hover:text-gold">
                            {child.label}
                          </span>
                          {child.note && <span className="mt-0.5 block text-xs text-muted">{child.note}</span>}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[950] bg-charcoal lg:hidden"
          >
            <Container className="flex h-full flex-col py-6">
              <div className="flex items-center justify-between">
                <Logo invert />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-10 flex flex-1 flex-col gap-1 overflow-y-auto no-scrollbar">
                {primaryNav.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                    className="border-b border-white/10 py-1"
                  >
                    <Link href={item.href} className="block py-3 font-serif text-3xl text-[#f7f4ef]">
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="flex flex-wrap gap-x-5 gap-y-1 pb-3">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="text-sm text-white/55 hover:text-gold">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href="/contact" variant="gold" size="lg" className="w-full">
                  Book a Private Visit
                </ButtonLink>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 text-sm text-white/70"
                >
                  <Phone className="h-4 w-4" /> {site.phone}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
