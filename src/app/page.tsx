"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  Shield,
  Briefcase,
  TrendingUp,
  FileText,
  UserCheck,
  Cpu,
  Home as HomeIcon,
  Truck,
  ArrowRight,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import ModelViewer from "@/components/ModelViewer";

const services = [
  {
    id: "consultancy-and-advisory",
    name: "Consultancy & Advisory",
    desc: "Market entry strategies, business restructuring, and investment advisories for India expansions.",
    icon: Briefcase,
    num: "01",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "legal-and-regulatory",
    name: "Legal & Regulatory",
    desc: "Company incorporations, IP protections, documentation audits, and foreign investment clearances.",
    icon: Shield,
    num: "02",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "accounting-and-financial",
    name: "Accounting & Financial",
    desc: "Statutory audits, tax filing, NRI wealth portfolios, and capital raising initiatives.",
    icon: TrendingUp,
    num: "03",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "market-research",
    name: "Market Research",
    desc: "Consumer insights, competitor mapping, and data-driven business development campaigns.",
    icon: FileText,
    num: "04",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "hr-and-allied-compliance",
    name: "HR & Allied Compliance",
    desc: "Talent acquisition, executive searches, payroll management, and leadership development.",
    icon: UserCheck,
    num: "05",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "technology-related",
    name: "Technology Services",
    desc: "Bespoke ERP developments, CRM setups, IT infrastructure audits, and helpdesk support.",
    icon: Cpu,
    num: "06",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "property-management",
    name: "Property Management",
    desc: "Commercial acquisitions, site developments, tenant management, and renovations.",
    icon: HomeIcon,
    num: "07",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "logistics-and-supply-chain",
    name: "Logistics & Supply Chain",
    desc: "Transportation routes optimization, 3PL logistics, customs clearance, and warehouse controls.",
    icon: Truck,
    num: "08",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
  },
];

const timelineSteps = [
  {
    title: "1. Mandate Definition",
    desc: "We analyze your specific market goals, regulatory liabilities, and scale timelines.",
  },
  {
    title: "2. Strategic Blueprinting",
    desc: "Our cross-disciplinary legal, finance, and logistics experts architect a custom compliance structure.",
  },
  {
    title: "3. Execution & Implementation",
    desc: "Filing incorporations, deploying custom technologies, and securing operational assets.",
  },
  {
    title: "4. Continuous Audit",
    desc: "Ensuring tax planning, IP protections, and governance reports are executed with zero friction.",
  },
];

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      Math.floor(latest * services.length),
      services.length - 1
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setFormSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION WITH VIDEO BACKGROUND */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#c2c2c2]">
        {/* Background Video - Desktop */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero_poster.webp"
          className="absolute inset-0 w-full h-full object-cover z-0 hidden md:block"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* Background Video - Mobile */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/mobile_hero_poster.webp"
          className="absolute inset-0 w-full h-full object-cover z-0 md:hidden"
        >
          <source src="/mobile_hero.mp4" type="video/mp4" />
        </video>

        {/* Bottom Fade Overlay to blend seamlessly with the background color below */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#c2c2c2] via-[#c2c2c2]/40 to-transparent z-10 pointer-events-none" />

        {/* Hero Foreground Content Overlay (Removed Button to keep pure video) */}

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none">
          <span className="text-label-caps text-[9px] text-white/80 uppercase tracking-[0.3em]">
            Scroll to descend
          </span>
          <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-full bg-secondary-fixed"
            />
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & STORY SECTION */}
      <section className="py-32 bg-transparent relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-24">
          
          {/* Main Strategic Statement and Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16">
            <div className="col-span-1 lg:col-span-7">
              <h2 className="text-headline-lg text-primary font-light leading-tight">
                Precision In Every Verdict.
              </h2>
              <p className="text-body-lg text-on-surface-variant mt-6 max-w-xl">
                SS Marks provides unrivaled strategic counsel, legal audit, and financial compliance for corporate leaders who value discretion and intellectual rigor.
              </p>
            </div>
            
            <div className="col-span-1 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:justify-end">
              <div className="p-0 text-center lg:text-left">
                <span className="text-display-lg md:text-5xl text-primary block font-light font-display">98%</span>
                <span className="text-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-2 block">
                  Litigation Success
                </span>
              </div>
              <div className="p-0 text-center lg:text-left">
                <span className="text-display-lg md:text-5xl text-secondary block font-light font-display">150+</span>
                <span className="text-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-2 block">
                  Cross-Border Mandates
                </span>
              </div>
            </div>
          </div>

          {/* Philosophy Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <span className="text-label-caps text-secondary uppercase tracking-[0.2em] mb-4 block">
                Our Philosophy
              </span>
              <h3 className="text-headline-md text-primary mb-8 leading-tight font-light">
                Architectural Defense. <br />
                Clinical Strategy.
              </h3>
              <p className="text-body-md text-on-surface-variant mb-8 leading-relaxed">
                We view every corporate challenge as a structural system—one that requires regulatory foresight, absolute execution integrity, and complete alignment with statutory frameworks. We handle everything from market entry blueprints to daily operations, ensuring compliance and growth in complex environments.
              </p>
              <p className="text-body-md text-on-surface-variant italic border-l-2 border-secondary pl-6">
                &ldquo;The highest form of compliance is unseen. We engineer your corporate structures to be resilient and legally unassailable from day one.&rdquo;
              </p>
            </div>

            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src="/images/SS-Marks-About-1.png"
                alt="SS Marks Corporate Meeting Room"
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 LEGAL & REGULATORY SHOWCASE WITH 3D MODEL */}
      <section className="py-32 bg-transparent relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Interactive 3D Lady Justice Model (Left) */}
            <div className="col-span-1 lg:col-span-6 h-[450px] w-full flex items-center justify-center relative">
              <div className="w-full h-full">
                <ModelViewer />
              </div>
            </div>

            {/* Legal Services Details (Right) */}
            <div className="col-span-1 lg:col-span-6 space-y-8">
              <div>
                <span className="text-label-caps text-secondary uppercase tracking-[0.2em] mb-4 block">
                  Legal & Regulatory Showcase
                </span>
                <h2 className="text-headline-lg text-primary leading-tight font-light">
                  Defending Your Corporate Mandate.
                </h2>
                <p className="text-body-md text-on-surface-variant mt-6 leading-relaxed">
                  Navigating the regulatory environment in India requires absolute statutory precision. We protect our clients by ensuring all corporate documentation, IP registrations, and foreign investments comply fully with standard regulatory requirements.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    Incorporation Services
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Assisting with corporate structuring and legal registrations under The Companies Act, 2013.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    Intellectual Property
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Registering Trademarks, Patents, Copyrights, and Design Rights to protect core intellectual property.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    FEMA & FDI Compliance
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Ensuring adherence to Foreign Exchange Management Act and handling capital/profit repatriations.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    Documentation & Drafting
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Drafting secure Agreements, NDA structures, and filing documentation for litigation hearings.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <Link href="/services/legal-and-regulatory">
                  <button className="bg-primary hover:bg-secondary text-on-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all rounded-full cursor-pointer flex items-center gap-2 group">
                    <span>Examine Legal Scope</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 3. PRACTICE AREAS SECTION */}
      <section ref={containerRef} className="relative h-[600vh] bg-transparent">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
          <div className="max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop relative h-[80vh] md:h-[70vh] flex flex-col justify-between">
            {/* Header part */}
            <div className="flex flex-row justify-between items-start md:items-end w-full">
              <div>
                <span className="text-label-caps text-secondary uppercase tracking-[0.2em] mb-2 block">
                  Core Disciplines
                </span>
                <h2 className="text-headline-md md:text-headline-lg text-primary font-light">
                  Enterprise Practice Areas.
                </h2>
              </div>
              <div className="flex flex-col items-end gap-2 mt-4 md:mt-0">
                <div className="text-sm font-mono text-secondary tracking-widest">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </div>
                <Link
                  href="/about"
                  className="text-label-sm border-b border-primary text-primary pb-1 font-semibold hover:text-secondary hover:border-secondary transition-colors"
                >
                  Learn More About Our Team
                </Link>
              </div>
            </div>

            {/* Slide Presentation (one service at a time) */}
            <div className="relative flex-grow flex items-center mt-12 md:mt-16 w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <Link
                    href={`/services/${services[activeIndex].id}`}
                    className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center focus:outline-none"
                  >
                    {/* Image Column */}
                    <div className={`relative aspect-[16/10] md:aspect-[1.5] overflow-hidden rounded-2xl bg-[#c2c2c2]/20 ${activeIndex % 2 === 1 ? 'md:order-2' : ''}`}>
                      <img
                        src={services[activeIndex].image}
                        alt={services[activeIndex].name}
                        className="w-full h-full object-cover transition-all duration-1000"
                      />
                    </div>

                    {/* Text Column */}
                    <div className={`space-y-4 md:space-y-6 ${activeIndex % 2 === 1 ? 'md:order-1' : ''} px-4 md:px-0`}>
                      <span className="text-sm font-mono text-secondary block">
                        {services[activeIndex].num}
                      </span>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-light text-primary group-hover:text-secondary transition-colors leading-tight">
                        {services[activeIndex].name}
                      </h3>
                      <p className="text-sm md:text-base text-on-surface-variant leading-relaxed max-w-lg">
                        {services[activeIndex].desc}
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary border-b border-primary/20 pb-1 group-hover:text-secondary group-hover:border-secondary transition-colors">
                          Explore Practice Area
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. METHODOLOGY & TIMELINE SECTION */}
      <section className="py-32 bg-transparent relative">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-label-caps text-secondary uppercase tracking-[0.2em] mb-4 block">
              Approaching Methodology
            </span>
            <h2 className="text-headline-lg text-primary font-light">
              The Path to Seamless Operations.
            </h2>
            <p className="text-body-md text-on-surface-variant mt-4">
              We apply an architectural rigor to every phase of business deployment and compliance management in India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {timelineSteps.map((step, idx) => (
              <div
                key={idx}
                className="space-y-4"
              >
                <span className="text-sm font-mono text-secondary block">
                  0{idx + 1}
                </span>
                <h4 className="text-lg font-light text-primary">{step.title}</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION & CONSULTATION FORM */}
      <section className="py-40 bg-primary text-white relative overflow-hidden">

        <div className="relative z-10 max-w-3xl mx-auto px-margin-mobile text-center">
          <span className="text-label-caps text-secondary-fixed uppercase tracking-[0.25em] mb-4 block">
            Begin Your Engagement
          </span>
          <h2 className="text-headline-lg text-white mb-12 font-light leading-tight">
            Secure Your Legacy. <br />
            Define Your India Mandate.
          </h2>

          <div className="p-0 text-left mt-8 max-w-xl mx-auto">
            {formSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <CheckCircle className="w-16 h-16 text-secondary-fixed mb-6" />
                <h3 className="text-headline-md text-white font-light mb-2">Request Transmitted</h3>
                <p className="text-sm text-white/70 max-w-sm">
                  Your corporate advisory request has been encrypted and sent. A partner will contact you directly within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-label-caps text-[10px] text-white/70 block mb-2 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 focus:bg-white/10 px-4 py-3.5 text-sm text-white focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. Alistair Marks"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-label-caps text-[10px] text-white/70 block mb-2 uppercase tracking-wider">
                      Professional Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 focus:bg-white/10 px-4 py-3.5 text-sm text-white focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. partner@firm.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-label-caps text-[10px] text-white/70 block mb-2 uppercase tracking-wider">
                    Engagement Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full bg-white/5 focus:bg-white/10 px-4 py-3.5 text-sm text-white focus:outline-none rounded-2xl transition-all resize-none"
                    placeholder="Briefly state your regulatory, compliance, or structural mandates in India."
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-white text-primary hover:bg-secondary-fixed font-bold py-4 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 group"
                  >
                    <span>Request Private Consultation</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
