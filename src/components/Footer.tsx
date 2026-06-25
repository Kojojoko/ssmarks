"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  const practiceAreas = [
    { name: "Consultancy & Advisory", href: "/services/consultancy-and-advisory" },
    { name: "Legal & Regulatory", href: "/services/legal-and-regulatory" },
    { name: "Accounting & Financial", href: "/services/accounting-and-financial" },
    { name: "Market Research", href: "/services/market-research" },
    { name: "HR & Allied Compliance", href: "/services/hr-and-allied-compliance" },
    { name: "Technology Services", href: "/services/technology-related" },
    { name: "Property Management", href: "/services/property-management" },
    { name: "Logistics & Supply Chain", href: "/services/logistics-and-supply-chain" },
  ];

  const firmLinks = [
    { name: "Our Story", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Protocol", href: "/privacy-policy" },
    { name: "Terms of Engagement", href: "/terms-of-use" },
  ];

  return (
    <footer className="bg-primary text-white border-t border-white/10 relative overflow-hidden">
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-24 pb-12">
        <div className="grid grid-cols-12 gap-y-12 md:gap-gutter">
          {/* Brand Col */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-start">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 flex items-center justify-center bg-white text-primary font-display font-semibold text-lg border border-white/20">
                SS
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-wider text-white">
                  SS MARKS
                </span>
                <span className="text-[9px] font-body tracking-[0.25em] text-white/60 uppercase">
                  Enterprise Solutions
                </span>
              </div>
            </Link>
            <p className="text-white/70 font-body text-sm leading-relaxed mb-8 max-w-sm">
              Intellectual Rigor. Absolute Discretion. We define the standard of corporate counsel, compliance, and strategic growth advisory for market-leading enterprises.
            </p>
            
            {/* Contact Quick Details */}
            <div className="space-y-3 text-sm text-white/80">
              <a href="mailto:ssmarks2008@gmail.com" className="flex items-center gap-3 hover:text-secondary-fixed transition-colors">
                <Mail className="w-4.5 h-4.5 text-secondary-fixed-dim" />
                <span>ssmarks2008@gmail.com</span>
              </a>
              <div className="flex items-start gap-3">
                <Phone className="w-4.5 h-4.5 text-secondary-fixed-dim mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+919791007887" className="hover:text-secondary-fixed transition-colors">+91 97910 07887</a>
                  <a href="tel:+914443560731" className="hover:text-secondary-fixed transition-colors">+91 44 4356 0731</a>
                </div>
              </div>
            </div>
          </div>

          {/* Practice Areas Link Col */}
          <div className="col-span-6 md:col-span-4 lg:col-span-3">
            <h6 className="font-body text-xs font-bold uppercase tracking-widest text-secondary-fixed-dim mb-8">
              Practice Areas
            </h6>
            <ul className="space-y-4">
              {practiceAreas.map((area, idx) => (
                <li key={idx}>
                  <Link
                    href={area.href}
                    className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-secondary-fixed-dim opacity-0 group-hover:opacity-100 transition-opacity" />
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm Link Col */}
          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="font-body text-xs font-bold uppercase tracking-widest text-secondary-fixed-dim mb-8">
              Firm
            </h6>
            <ul className="space-y-4">
              {firmLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Col */}
          <div className="col-span-12 md:col-span-5 lg:col-span-3">
            <h6 className="font-body text-xs font-bold uppercase tracking-widest text-secondary-fixed-dim mb-8">
              Our Offices
            </h6>
            <div className="space-y-6 text-sm text-white/70">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-secondary-fixed-dim shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block mb-1">Head Office</span>
                  <p className="leading-relaxed">
                    No. 5/3, II Floor, Pushpa Nagar Main Road, Nungambakkam, Chennai - 600 034
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-secondary-fixed-dim shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block mb-1">Branch Office</span>
                  <p className="leading-relaxed">
                    No. 2/4, II Floor, Pushpa Nagar Main Road, Nungambakkam, Chennai - 600 034
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/50 text-center md:text-left">
            © {new Date().getFullYear()} SS Marks. All Rights Reserved. Intellectual Rigor. Absolute Discretion.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-xs text-white/50">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Protocol
            </Link>
            <Link href="/terms-of-use" className="hover:text-white transition-colors">
              Terms of Engagement
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Consultation Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
