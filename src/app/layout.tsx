import type { Metadata } from "next";
import { Barlow, Fira_Code } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://belerion.ai/";
const SITE_TITLE =
  "Belerion | AI for Counter-Drone Systems & Autonomous Interceptors";
const SITE_DESCRIPTION =
  "Belgian spin-off of ULiège. Reinforcement learning decision layer for counter-drone weapon systems, autonomous interceptor drones and unmanned systems.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Belerion",
  legalName: "Belerion SRL",
  alternateName: "Belerion AI",
  url: SITE_URL,
  logo: "https://belerion.ai/images/belerion_logo_400_400.png",
  foundingDate: "2025-09-11",
  email: "info@belerion.ai",
  address: {
    "@type": "PostalAddress",
    addressCountry: "BE",
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "BCE",
    value: "1027.501.796",
  },
  sameAs: ["https://www.linkedin.com/company/belerion"],
  founder: [
    {
      "@type": "Person",
      name: "Pascal Leroy",
      honorificPrefix: "Dr.",
      jobTitle: "Co-Founder, CEO",
      sameAs: [
        "https://paleroy.github.io/",
        "https://linkedin.com/in/pasleroy",
        "https://x.com/paleroy",
      ],
    },
    {
      "@type": "Person",
      name: "Damien Ernst",
      honorificPrefix: "Prof.",
      jobTitle: "Co-Founder, CSO",
      sameAs: [
        "https://damien-ernst.be/",
        "https://linkedin.com/in/damienernst",
        "https://x.com/DamienERNST1",
      ],
    },
    {
      "@type": "Person",
      name: "Arthur Louette",
      jobTitle: "Co-Founder",
      sameAs: [
        "https://louettearthur.github.io/",
        "https://www.linkedin.com/in/arthur-louette/",
        "https://x.com/arthurlouette",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "AI",
    "Reinforcement Learning",
    "Defence",
    "Robotics",
    "Control Systems",
    "Autonomous Systems",
    "Counter-UAS",
    "Simulation",
    "Belerion",
    "European AI",
  ],
  authors: [{ name: "Belerion" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Belerion",
    images: [
      {
        url: "https://belerion.ai/images/belerion_logo_400_400.png",
        alt: "Belerion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${barlow.variable} ${firaCode.variable} antialiased grain-overlay`}
      >
        {children}
      </body>
    </html>
  );
}
