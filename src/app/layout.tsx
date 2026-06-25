import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SS Marks | Precision In Every Verdict | Enterprise legal counsel",
  description:
    "SS Marks provides corporate advisory, legal compliance, financial audit, and strategic market research services. Absolute discretion, intellectual rigor.",
  keywords: [
    "SS Marks",
    "Corporate Compliance",
    "Legal Advisory Chennai",
    "Financial Audit Services",
    "Market Research India",
    "Property Management Chennai",
    "Logistics Consulting",
  ],
  openGraph: {
    title: "SS Marks | Precision In Every Verdict",
    description:
      "Enterprise legal counsel, compliance audits, and corporate advisory solutions for market leaders.",
    url: "https://ssmarks.com",
    siteName: "SS Marks",
    images: [
      {
        url: "https://ssmarks.com/images/SS-MARKS-Logo-Color.png",
        width: 800,
        height: 600,
        alt: "SS Marks Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "SS Marks",
    "image": "https://ssmarks.com/images/SS-MARKS-Logo-Color.png",
    "@id": "https://ssmarks.com/#organization",
    "url": "https://ssmarks.com",
    "telephone": "+919791007887",
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "No. 5/3, II Floor, Pushpa Nagar Main Road, Nungambakkam",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "postalCode": "600034",
        "addressCountry": "IN",
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "No. 2/4, II Floor, Pushpa Nagar Main Road, Nungambakkam",
        "addressLocality": "Chennai",
        "addressRegion": "Tamil Nadu",
        "postalCode": "600034",
        "addressCountry": "IN",
      },
    ],
    "description":
      "SS Marks delivers corporate legal counsel, financial compliance audits, market research, and tech-driven logistics management.",
  };

  return (
    <html lang="en" className="scroll-smooth h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface antialiased">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
