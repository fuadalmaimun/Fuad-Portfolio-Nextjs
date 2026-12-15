import JsonLd from "../src/components/JsonLd";
import "../src/styles/globals.css";

const SITE_URL = "https://fuad-al-maimun.vercel.app";
const DESCRIPTION =
  "Fuad Al Maimun is a Full Stack Developer from Dhaka, Bangladesh building modern web applications with React, Next.js, TypeScript, Node.js, Express and MongoDB. Explore Fuad Portfolio projects: PizzaHub, ParcelPro, ClothKn and HireLoop.";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  // Site name Google should show for this portfolio.
  applicationName: "Fuad Portfolio",

  title: {
    default: "Fuad Al Maimun | Full Stack Developer — Fuad Portfolio",
    template: "%s | Fuad Al Maimun",
  },

  description: DESCRIPTION,

  keywords: [
    "Fuad Al Maimun",
    "Fuad Portfolio",
    "Fuad Al Maimun Portfolio",
    "fuadalmaimun",
    "Full Stack Developer Bangladesh",
    "React Developer Dhaka",
    "Next.js Developer",
    "MERN Stack Developer",
    "Web Developer Bangladesh",
    "PizzaHub",
    "ParcelPro",
    "ClothKn",
    "HireLoop",
  ],

  authors: [{ name: "Fuad Al Maimun", url: SITE_URL }],
  creator: "Fuad Al Maimun",
  publisher: "Fuad Al Maimun",
  category: "technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Fuad Al Maimun | Full Stack Developer — Fuad Portfolio",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Fuad Portfolio",
    locale: "en_US",
    type: "profile",
    firstName: "Fuad",
    lastName: "Al Maimun",
    username: "fuadalmaimun",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fuad Al Maimun — Full Stack Developer, Fuad Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fuad Al Maimun | Full Stack Developer — Fuad Portfolio",
    description: DESCRIPTION,
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,600;1,700;1,900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" href="/images/profile.png" />
      </head>
      <body className="bg-[#020604] text-zinc-100 antialiased">
        <JsonLd />

        {children}
      </body>
    </html>
  );
}

// redeploy trigger 2026-12-15
