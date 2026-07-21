"use client";

import { usePathname } from "next/navigation";
import type { PropsWithChildren } from "react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";

/**
 * Wraps the public site with its full chrome (smooth scroll, nav, footer,
 * floating actions, cursor, loading screen). Admin routes opt out entirely
 * so the dashboard gets a clean, app-like shell.
 */
export default function AppChrome({ children }: PropsWithChildren) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }
  return (
    <SmoothScroll>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </SmoothScroll>
  );
}
