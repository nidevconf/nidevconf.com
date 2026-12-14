/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./site.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nidevconf.com"),
  title: {
    default:
      "NIDC 2027 — Northern Ireland Developer Conference",
    template: "%s | NIDC 2027 — Northern Ireland Developer Conference",
  },
  description:
    "NIDC gathers enthusiasts, students, and professionals across software, product, cloud, data, UX, games, infrastructure, open source, security, AI, and everything in between. NIDC 2027 date to be announced.",
  keywords: [
    "NIDC",
    "NIDC 2026",
    "NIDC 2027",
    "Northern Ireland Developer Conference",
    "Northern Ireland Developers Conference",
    "Belfast tech conference",
    "tech conference Belfast",
    "International Convention Centre Belfast",
    "software developer conference",
    "NI tech community",
    "developer conference UK",
    "tech event Belfast",
    "software engineering conference",
    "Northern Ireland tech",
    "Belfast developer meetup",
    "programming conference",
    "cloud computing conference",
    "AI conference Belfast",
    "cybersecurity conference",
    "devops conference",
    "UX conference Belfast",
    "data science conference",
    "open source conference",
    "tech talks Belfast",
    "tech networking Belfast",
  ],
  openGraph: {
    title: "NIDC 2027 — Northern Ireland Developer Conference",
    description:
      "The event of the year for the tech community. 2027 date to be announced.",
    url: "https://nidevconf.com",
    siteName: "NIDC — Northern Ireland Developer Conference",
    type: "website",
    locale: "en_GB",
    // Static image lives in /public (not a Next metadata route): GitHub Pages
    // serves the extensionless route output as application/octet-stream, which
    // LinkedIn/Slack/etc. reject. A real .jpg is served as image/jpeg.
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 628,
        alt: "An attendee runs in with arms raised to a cheering crowd at NIDC closing ceremony",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NIDC 2027 — Northern Ireland Developer Conference",
    description:
      "The event of the year for the tech community. 2027 date to be announced.",
    images: ["/opengraph-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://nidevconf.com",
  },
  other: {
    "geo.region": "GB-NIR",
    "geo.placename": "Belfast",
    "geo.position": "54.597805;-5.920240",
    ICBM: "54.597805, -5.920240",
  },
};

/* Structured data for search engines and AI assistants. Until NIDC 2027 has a
   confirmed date and venue, this describes NIDC as an annual series and lists
   2026 as a past edition: no future date, no venue, no ticket offer. When 2027
   is confirmed, add it as another Event in subEvent (with offers) and point the
   series' description at it. */
const ORG_ID = "https://nidevconf.com/#organization";
const SERIES_ID = "https://nidevconf.com/#series";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Northern Ireland Developer Conference",
      alternateName: "NIDC",
      url: "https://nidevconf.com",
      logo: "https://nidevconf.com/icon-512.png",
      email: "organisers@nidevconf.com",
      sameAs: [
        "https://www.youtube.com/nidevconf",
        "https://www.tiktok.com/@nidevconf",
        "https://www.linkedin.com/company/nidevconf",
        "https://www.instagram.com/nidevconf/",
        "https://github.com/nidevconf",
      ],
    },
    {
      "@type": "EventSeries",
      "@id": SERIES_ID,
      name: "NIDC — Northern Ireland Developer Conference",
      description:
        "An annual community-run tech conference in Belfast. NIDC gathers enthusiasts, students, and professionals across software, product, cloud, data, UX, games, infrastructure, open source, security, AI, and everything in between. The NIDC 2027 date is to be announced.",
      url: "https://nidevconf.com",
      image: "https://nidevconf.com/opengraph-image.jpg",
      organizer: { "@id": ORG_ID },
      inLanguage: "en-GB",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      subEvent: [
        {
          "@type": "Event",
          name: "NIDC 2026 — 10th anniversary",
          description:
            "The tenth Northern Ireland Developer Conference: technical talks, workshops and community villages.",
          startDate: "2026-11-21T08:00:00+00:00",
          endDate: "2026-11-21T17:10:00+00:00",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: "International Convention Centre Belfast (Waterfront Hall)",
            address: {
              "@type": "PostalAddress",
              streetAddress: "2 Lanyon Place",
              addressLocality: "Belfast",
              addressRegion: "Northern Ireland",
              postalCode: "BT1 3WH",
              addressCountry: "GB",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 54.597805,
              longitude: -5.92024,
            },
          },
          organizer: { "@id": ORG_ID },
          superEvent: { "@id": SERIES_ID },
          image: "https://nidevconf.com/opengraph-image.jpg",
          url: "https://nidevconf.com",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Resolve the stored system/light/dark preference to a concrete
            data-theme before first paint, or the light canvas flashes. This is
            also why site.css needs no prefers-color-scheme copy of any rule. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem('theme')||'system';var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})()`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Poppins:wght@400;500;600&family=Inter:wght@400;500&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
