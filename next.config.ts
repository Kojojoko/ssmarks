import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/terms-of-use.html",
        destination: "/terms-of-use",
        permanent: true,
      },
      {
        source: "/Consultancy-and-Advisory-Services.html",
        destination: "/services/consultancy-and-advisory",
        permanent: true,
      },
      {
        source: "/Legal-and-Regulatory-Compliance-Services.html",
        destination: "/services/legal-and-regulatory",
        permanent: true,
      },
      {
        source: "/Accounting-and-Financial-Compliance-Services.html",
        destination: "/services/accounting-and-financial",
        permanent: true,
      },
      {
        source: "/Market-Research-and-Business-Development-Services.html",
        destination: "/services/market-research",
        permanent: true,
      },
      {
        source: "/HR-and-Allied-Compliance-Services.html",
        destination: "/services/hr-and-allied-compliance",
        permanent: true,
      },
      {
        source: "/Technology-related-Services.html",
        destination: "/services/technology-related",
        permanent: true,
      },
      {
        source: "/Property-Management-and-Real-Estate-Services.html",
        destination: "/services/property-management",
        permanent: true,
      },
      {
        source: "/Logistics-and-Supply-Chain-Management.html",
        destination: "/services/logistics-and-supply-chain",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
