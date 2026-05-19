import type { Metadata } from "next";
import { Providers } from "@/components/layout/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Qurbani Connect - Livestock Marketplace for Eid",
    template: "%s | Qurbani Connect",
  },
  description:
    "Connecting farmers and buyers for Eid livestock. Browse goats, cows, camels, and sheep from trusted farmers near you.",
  keywords: ["qurbani", "eid", "livestock", "marketplace", "farmers", "buyers", "goat", "cow", "camel", "sheep"],
  openGraph: {
    title: "Qurbani Connect - Livestock Marketplace",
    description: "Connecting farmers and buyers for Eid livestock.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
