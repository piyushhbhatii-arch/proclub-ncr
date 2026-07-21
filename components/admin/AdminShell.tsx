"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PropsWithChildren } from "react";
import { Building2, FileText, Home, LayoutDashboard, LogOut, MapPin, MessageSquareQuote, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/localities", label: "Localities", icon: MapPin },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/team", label: "Team", icon: Users },
];

export default function AdminShell({ children }: PropsWithChildren) {
  const pathname = usePathname();

  const signOut = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.href = "/admin";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-[1400px]">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-surface p-5 lg:flex">
          <div className="flex items-baseline gap-2 px-2">
            <span className="font-serif text-xl">Pro Club</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">CMS</span>
          </div>
          <nav className="mt-8 flex-1 space-y-1">
            {nav.map((item) => {
              const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                    active ? "bg-gold-tint text-gold" : "text-muted hover:bg-surface-2 hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" /> {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="space-y-1 border-t border-border pt-4">
            <Link href="/" target="_blank" className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted hover:text-foreground">
              <Home className="h-4 w-4" /> View site
            </Link>
            <button onClick={signOut} className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted hover:text-red-500">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </aside>

        {/* Mobile top nav */}
        <div className="flex-1">
          <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-3 lg:hidden">
            <span className="font-serif text-lg">Pro Club CMS</span>
            <button onClick={signOut} className="text-sm text-muted">Sign out</button>
          </header>
          <div className="lg:hidden">
            <nav className="flex gap-1 overflow-x-auto border-b border-border bg-surface px-3 py-2 no-scrollbar">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs text-muted hover:text-gold">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <main className="p-5 sm:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
