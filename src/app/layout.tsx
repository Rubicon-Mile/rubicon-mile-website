import type { Metadata } from "next";
import {
  Libre_Baskerville,
  Red_Hat_Display,
  Red_Hat_Mono,
  Red_Hat_Text,
} from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const display = Red_Hat_Display({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const body = Red_Hat_Text({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

const mono = Red_Hat_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-outlier-face",
  display: "swap",
});

const brand = Libre_Baskerville({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brand-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rubicon Mile Logistics · Lease on",
  description:
    "Own your truck? Haul under Rubicon’s carrier authority with dispatch support, help with broker paperwork, and itemized settlements.",
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${brand.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
