import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_NAME,
  getMetadataBase,
  homeMetadata,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";
import "./fonts.css";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: homeMetadata.title as string,
    template: `%s | ${SITE_NAME}`,
  },
  description: homeMetadata.description,
  keywords: homeMetadata.keywords,
  robots: homeMetadata.robots,
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23f2ad5b' width='100' height='100'/><text x='50' y='62' text-anchor='middle' font-size='42' font-weight='bold' fill='%235a7f9e'>HB</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={barlow.variable}>
      <body>
        <JsonLd data={[webSiteJsonLd(), localBusinessJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
