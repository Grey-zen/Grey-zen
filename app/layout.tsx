import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121719",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://grey-zen.github.io"),
  title: {
    default: "Grey Zen | Spaces, Surfaces & Sourcing",
    template: "%s | Grey Zen",
  },
  description:
    "Discover thoughtful interior spaces, premium tiles, natural stone, sanitaryware and considered material sourcing with Grey Zen.",
  applicationName: "Grey Zen",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Grey Zen",
    title: "Grey Zen | Spaces, Surfaces & Sourcing",
    description: "Thoughtful spaces. Considered surfaces. Global possibilities.",
    images: [site.logo],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grey Zen | Spaces, Surfaces & Sourcing",
    images: [site.logo],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-adsense-account"
          content="ca-pub-3421066322965518"
        />
        <meta
          name="google-site-verification"
          content="EmYJSTACL21u_UrovBQhg14B3iTkEvNTrE5_aurLdB8"
        />
        <meta
          name="msvalidate.01"
          content="6888DA30575A978CAE3E05EFC8501778"
        />
        <meta name="yandex-verification" content="03362ad262a4b596" />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
