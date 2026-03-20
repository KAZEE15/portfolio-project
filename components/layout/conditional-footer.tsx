"use client";

import { usePathname } from "next/navigation";
import FooterCTA from "./footer-cta";

export default function ConditionalFooter() {
  const pathname = usePathname();

  // Hide footer on home page
  if (pathname === "/") return null;

  return <FooterCTA />;
}
