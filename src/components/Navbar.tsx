"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Globe, Shield, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  { name: "Consultancy & Advisory", href: "/services/consultancy-and-advisory" },
  { name: "Legal & Regulatory", href: "/services/legal-and-regulatory" },
  { name: "Accounting & Financial", href: "/services/accounting-and-financial" },
  { name: "Market Research", href: "/services/market-research" },
  { name: "HR & Allied Compliance", href: "/services/hr-and-allied-compliance" },
  { name: "Technology Services", href: "/services/technology-related" },
  { name: "Property & Real Estate", href: "/services/property-management" },
  { name: "Logistics & Supply Chain", href: "/services/logistics-and-supply-chain" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-[1280px] z-50 transition-all duration-500 rounded-full border border-white/45 bg-white/25 backdrop-blur-[32px] backdrop-saturate-[180%] shadow-[0_10px_40px_-10px_rgba(24,17,92,0.08),inset_0_1px_1px_0_rgba(255,255,255,0.6)] ${
          scrolled
            ? "py-3 shadow-lg"
            : "py-4"
        }`}
      >
        <nav className="flex justify-between items-center w-full px-6 md:px-8 py-1 max-w-container-max mx-auto">
          {/* Logo Section */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/SS-MARKS-Logo-Color.png"
              alt="SS Marks Logo"
              width={140}
              height={45}
              className="h-11 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-label-caps text-xs text-on-surface-variant hover:text-secondary transition-colors"
            >
              Home
            </Link>

            {/* Dropdown for Services */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-label-caps text-xs text-on-surface-variant hover:text-secondary transition-colors focus:outline-none py-2">
                Practice Areas
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute left-0 mt-3 w-64 bg-white/75 backdrop-blur-xl border border-white/45 shadow-2xl p-2 z-50 rounded-2xl"
                  >
                    <div className="grid grid-cols-1 gap-1">
                      {services.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          className="px-4 py-2.5 text-xs text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all font-body font-medium flex items-center justify-between group rounded-xl"
                        >
                          {service.name}
                          <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold">→</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className="text-label-caps text-xs text-on-surface-variant hover:text-secondary transition-colors"
            >
              Firm History
            </Link>
            <Link
              href="/contact"
              className="text-label-caps text-xs text-on-surface-variant hover:text-secondary transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/contact">
              <button className="bg-primary text-on-primary px-6 py-3 font-body text-[11px] font-semibold uppercase tracking-widest hover:bg-primary/95 transition-all active:scale-98 cursor-pointer relative overflow-hidden group rounded-full">
                <span className="relative z-10">Private Consult</span>
                <span className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary focus:outline-none p-2 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white/75 backdrop-blur-2xl z-50 md:hidden p-8 flex flex-col justify-between border-l border-white/20 shadow-2xl"
            >
              <div className="flex flex-col space-y-8">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center bg-primary text-white font-display font-semibold text-sm">
                      SS
                    </div>
                    <span className="font-display font-bold text-primary tracking-wide">SS MARKS</span>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="text-primary cursor-pointer">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold tracking-wide text-primary border-b border-outline-variant/20 pb-2"
                  >
                    Home
                  </Link>
                  
                  <div className="flex flex-col space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                      Practice Areas
                    </span>
                    <div className="grid grid-cols-1 gap-2 pl-2">
                      {services.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          onClick={() => setIsOpen(false)}
                          className="text-xs text-on-surface-variant/90 hover:text-primary transition-colors py-1"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/about"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold tracking-wide text-primary border-b border-outline-variant/20 pb-2"
                  >
                    Firm History
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold tracking-wide text-primary border-b border-outline-variant/20 pb-2"
                  >
                    Contact
                  </Link>
                </div>
              </div>

              <div>
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <button className="w-full bg-primary text-on-primary py-4 font-body text-xs font-semibold uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer">
                    Private Consult
                  </button>
                </Link>
                <p className="text-[10px] text-on-surface-variant/60 text-center mt-4">
                  Absolute Discretion. Intellectual Rigor.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
