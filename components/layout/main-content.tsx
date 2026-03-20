"use client";

import { usePathname } from "next/navigation";

export default function MainContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main key={pathname} className={`flex-1 page-transition ${isHome ? "pb-24" : "pt-20"}`}>
      {children}
    </main>
  );
}
