import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  display: "swap"
});

const siteUrl = "https://hakitel.example.com"; // TODO: replace with real domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ХакиТел | GSM сервиз в Пловдив",
  description:
    "ХакиТел — GSM сервиз в Пловдив за ремонт на телефони и таблети. Голяма гама резервни части, експресни ремонти с гаранция.",
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: "ХакиТел | GSM сервиз в Пловдив",
    description:
      "Експресен ремонт на телефони и таблети в Пловдив с голям склад от резервни части и гаранция.",
    url: siteUrl,
    siteName: "ХакиТел",
    locale: "bg_BG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ХакиТел | GSM сервиз в Пловдив",
    description: "GSM сервиз в Пловдив — ремонт на телефони и таблети с гаранция."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bg">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
