import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import ConditionalFooter from "@/components/layout/conditional-footer";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Shanne Marvin Calimlim — Portfolio",
  description:
    "Web Developer & AI Engineer. Explore my projects, skills, and academic journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <main className="flex-1 pb-24">{children}</main>
        <ConditionalFooter />
        <Navbar />
      </body>
    </html>
  );
}
