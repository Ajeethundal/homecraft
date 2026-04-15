import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileLeadBar } from "@/components/MobileLeadBar";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://homecraftengineering.in"),
  title: {
    default: "Home Craft Design & Build | Premium Prefab Homes",
    template: "%s | Home Craft Design & Build",
  },
  description:
    "Premium marketing website for Home Craft Design & Build featuring prefab homes, modular cabins, hospitality-ready formats, policy pages, and lead-focused navigation.",
  openGraph: {
    title: "Home Craft Design & Build | Premium Prefab Homes",
    description:
      "A richer, more professional Home Craft website built to convert traffic into leads.",
    url: "https://homecraftengineering.in",
    siteName: "Home Craft Design & Build",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable}`}>
        <div className="backgroundVeil" />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileLeadBar />
      </body>
    </html>
  );
}
