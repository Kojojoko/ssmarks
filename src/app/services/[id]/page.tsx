import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Calendar, PhoneCall, FileText } from "lucide-react";
import Image from "next/image";

interface ServiceDetail {
  title: string;
  desc: string;
  focus: string[];
  img: string;
}

const serviceDetails: { [key: string]: ServiceDetail } = {
  "consultancy-and-advisory": {
    title: "Consultancy and Advisory Services",
    desc: "This service focuses on companies, startups, and global organizations seeking to enter the Indian market, evolve corporate operations, or manage complex regulatory requirements in India. We provide end-to-end, client-centric consulting covering market entry blueprints, business restructuring, statutory compliance, tax planning, and investment advisory.",
    focus: [
      "Approaching Methodology: Identifying the most effective business methodology in entering and expanding business strategies in India.",
      "Organizational Structure: Focuses on the most efficient and suitable corporate structures for international clients, including but not limited to franchise models, Joint Ventures, wholly-owned subsidiaries, Limited Liability Partnerships (LLPs), and Private/Public Limited Companies.",
      "Taxation and Legal Advisory: Offering insights into the Indian tax regime, Foreign Direct Investment (FDI) norms, and compliance with relevant laws such as the Income Tax Act, Goods and Services Tax (GST), FEMA (Foreign Exchange Management Act), and RBI regulations.",
    ],
    img: "/images/Consultancy-and-Advisory-Services.png",
  },
  "legal-and-regulatory": {
    title: "Legal and Regulatory Compliance Services",
    desc: "Navigating the regulatory environment in India can be a daunting task, especially for international businesses. Documentation and Record management are critical, yet often neglected, zones in corporate compliance. Our service educates clients and ensures full compliance with statutory laws, rules, and requirements.",
    focus: [
      "Incorporation: Assisting clients in incorporating various business structures under The Companies Act, 2013 and other related acts and rules.",
      "Intellectual Property (IP) Rights Protection: Providing services in registering Trademarks, Patents, Copyrights, and Design Rights to protect Intellectual Property in India.",
      "Business and Litigation: Ensuring that proper procedures are followed pursuant to any filings, litigation, and hearings.",
      "Foreign Investment Compliance: Ensuring adherence to FEMA regulations and handling repatriation of profits, dividends, and Foreign Direct Investments.",
      "Tax Compliance: Ensuring compliance with the Income Tax Act and Goods and Service Tax Act, including advice on Transfer Pricing, Tax Treaties, and other related regulations.",
      "Documentation: Ensuring proper physical and electronic documentation and record management in complying with various laws, rules, and regulations.",
      "Drafting Services: Preparing and drafting various documents, agreements, deeds, and notices pertaining to litigation in accordance with laws.",
    ],
    img: "/images/Legal-and-Regulatory-Compliance-Services.png",
  },
  "accounting-and-financial": {
    title: "Accounting and Financial Compliance Services",
    desc: "An audit is a comprehensive review of an organization's adherence to regulatory guidelines. It assesses the effectiveness of policies, risk management practices, and compliance preparations. According to Indian and International Accounting Standards, we ensure companies fulfill their financial reporting and auditing responsibilities. Our services deliver comprehensive corporate finance, portfolio advisory, tax management, and NRI financial planning.",
    focus: [
      "Bookkeeping and Accounting: Maintaining accurate and up-to-date financial records, ensuring compliance with Indian Accounting Standards (Ind AS).",
      "Statutory Audits: Conducting audits to meet the requirements of the Companies Act, 2013, and other relevant legislation.",
      "Tax Audits and Filing: Assisting clients in tax filings and preparing for statutory audits, ensuring compliance with Indian taxation laws.",
      "Audit & Assurance: Reviewing corporate frameworks to provide Statutory Audits, Tax Audits, and specific financial certifications.",
      "Taxation Services (Income Tax & GST): Delivering GST advisory, direct/indirect tax compliance, and representation before tax authorities.",
      "Ancillary Support: Advisory services on International Taxation, Due Diligence, Cross-Border Transactions, Transfer Pricing, and tax litigation.",
      "Investment Advisory: Offering tailored investment strategies for clients looking to diversify portfolios in India’s financial markets.",
      "Capital Raising: Assisting businesses in raising capital through equity, debt, and hybrid instruments.",
      "Tax Planning: Helping clients navigate India’s complex tax landscape and maximize their financial efficiency.",
      "Managing Portfolio: Overseeing investments that meet long-term financial objectives and risk tolerances.",
      "Financial Planning: Synthesizing assets, liabilities, income, expenses, and financial objectives to create comprehensive forecasts.",
    ],
    img: "/images/Accounting-and-Financial-Compliance-Services.png",
  },
  "market-research": {
    title: "Market Research and Business Development Services",
    desc: "Our market research services are driven by technology and consumer analytics to understand Indian consumer behavior, market trends, and competitive landscapes. We focus on bridging the gap between market demands and your organizational goals to drive significant business impact.",
    focus: [
      "Consumer Insights: Conducting primary and secondary research to understand Indian consumer preferences, buying behavior, and spending patterns.",
      "Competitive Analysis: Reviewing and analyzing the market share, product offerings, and expansion strategies of competitors.",
      "Business Development Strategy: Helping businesses design and implement growth strategies, partnerships, and channel footprints in India.",
      "Connecting to Companies: Bridging gaps and resolving operational issues to ease market entry and partnership creation.",
      "Creating Insights: Delivering clean research insights to drive strategic decisions and elevate business growth.",
    ],
    img: "/images/Market-Research-and-Business-Development-Services.png",
  },
  "hr-and-allied-compliance": {
    title: "HR and Allied Compliance Services",
    desc: "As businesses scale, finding the right talent and managing labor regulations becomes crucial. Our service provides end-to-end recruitment solutions for international companies looking to hire in India, helping NRIs/OCIs locate suitable opportunities, and managing all statutory employment compliance records.",
    focus: [
      "Talent Acquisition: Recruiting skilled professionals for sectors including Finance, Technology, Management, Engineering, and Healthcare.",
      "Executive Search: Assisting with high-level searches, focusing on senior management and C-suite leadership roles.",
      "NRI/OCI Placement Services: Helping NRIs/OCIs locate opportunities in India and recruiting international professionals for domestic firms.",
      "Record Maintenance: Coordinating and managing licensing work, payroll records, and allied statutory HR registrations.",
      "Leadership Development: Tailored training programs to nurture strategic decision-making, team management, and corporate behavior.",
      "Technical & Compliance Training: Professional training in IT, finance, marketing, and the latest legal/regulatory compliance practices.",
    ],
    img: "/images/HR-and-Allied-Compliance-Services.png",
  },
  "technology-related": {
    title: "Technology related Services",
    desc: "Technology is the backbone of modern businesses. We guide organizations through digital transformations, custom ERP/CRM setups, network infrastructure building, and round-the-clock IT helpdesk support to automate workflows and minimize operating costs.",
    focus: [
      "Custom Software Development: Providing bespoke solutions tailored to business needs, including ERP systems, CRMs, and e-commerce platforms.",
      "IT Infrastructure Management: Designing, building, and maintaining robust IT infrastructure for offices in India.",
      "Technology Consultation: Strategic advice on leveraging cloud platforms, process automation, and software architectures.",
      "New Technology Implementation: Assisting organizations in adopting modern tools (AI, cloud migration) to improve efficiency.",
      "IT Help Desk Support: Ongoing desktop and network support to quickly resolve technical issues for employees.",
    ],
    img: "/images/Technology-related-Services.png",
  },
  "property-management": {
    title: "Property Management and Real Estate Services",
    desc: "Our real estate and property division offers comprehensive advisory for commercial land acquisitions, building leasing, renovation oversight, contractor coordination, and ongoing tenant property management.",
    focus: [
      "Property Buying/Selling/Leasing: Facilitating transactions for commercial spaces, industrial plots, and prime residential locations in India.",
      "Renovation and Development: Project management for construction, interior renovations, contractor hiring, and milestone reviews.",
      "Property Management: Ongoing services including routine building maintenance, repairs, and tenant relations management.",
    ],
    img: "/images/Property-Management-and-Real-Estate-Services.png",
  },
  "logistics-and-supply-chain": {
    title: "Logistics and Supply Chain Management",
    desc: "This service supports corporate enterprises with end-to-end supply chain logistics, fleet optimization, warehousing, customs documentation, and 3PL integrations to facilitate frictionless movement of goods across India and globally.",
    focus: [
      "Transportation Management: Optimizing transport routes, freight costs, and fleet tracking for timely goods delivery.",
      "Warehousing and Inventory Management: Designing storage solutions, warehouse footprint optimization, and inventory controls.",
      "Customs Compliance: Handling customs clearance filings and ensuring import/export regulation adherence.",
      "Third-Party Logistics (3PL): Managing full supply chain networks as a trusted outsource partner.",
      "Supply Chain Analytics: Using data intelligence to identify delivery bottlenecks, forecast trends, and lower overall logistics costs.",
    ],
    img: "/images/Logistics-and-Supply-Chain-Management.png",
  },
};

const navigationList = [
  { name: "Consultancy & Advisory", id: "consultancy-and-advisory" },
  { name: "Legal & Regulatory", id: "legal-and-regulatory" },
  { name: "Accounting & Financial", id: "accounting-and-financial" },
  { name: "Market Research", id: "market-research" },
  { name: "HR & Allied Compliance", id: "hr-and-allied-compliance" },
  { name: "Technology Services", id: "technology-related" },
  { name: "Property & Real Estate", id: "property-management" },
  { name: "Logistics & Supply Chain", id: "logistics-and-supply-chain" },
];

export async function generateStaticParams() {
  return Object.keys(serviceDetails).map((key) => ({
    id: key,
  }));
}

export default async function ServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = serviceDetails[id];

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-10">
        
        {/* Breadcrumb Nav */}
        <div className="flex items-center gap-2 text-xs text-on-surface-variant/70 mb-10">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="hover:text-primary transition-colors">Practice Areas</span>
          <span>/</span>
          <span className="text-primary font-semibold">{service.title}</span>
        </div>

        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary hover:text-secondary transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </Link>

        {/* Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Main Content Area */}
          <div className="col-span-1 lg:col-span-8 space-y-16">
            
            {/* Header Title & Graphic */}
            <div className="space-y-6">
              <h1 className="text-headline-lg text-primary font-light leading-tight">
                {service.title}
              </h1>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-80 md:h-[400px] object-cover"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-primary pb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-secondary" />
                Service Scope & Mandate
              </h2>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                {service.desc}
              </p>
            </div>

            {/* Key Focus List */}
            <div className="space-y-8">
              <h2 className="text-lg font-semibold text-primary pb-3 flex items-center gap-2">
                <Check className="w-5 h-5 text-secondary" />
                Key Focus Areas
              </h2>
              <div className="space-y-6">
                {service.focus.map((item, idx) => {
                  const parts = item.split(":");
                  const heading = parts[0];
                  const details = parts.slice(1).join(":");
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="text-sm font-mono text-secondary shrink-0 mt-0.5">
                        0{idx + 1}
                      </div>
                      <div>
                        <span className="font-semibold text-primary block text-sm mb-1">
                          {heading}
                        </span>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          {details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="col-span-1 lg:col-span-4 space-y-8 lg:sticky lg:top-28">
            
            {/* Practice Areas Index */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary pb-3">
                Practice Areas
              </h3>
              <div className="flex flex-col gap-1">
                {navigationList.map((navItem, idx) => (
                  <Link
                    key={idx}
                    href={`/services/${navItem.id}`}
                    className={`px-0 py-2.5 text-xs font-medium transition-all flex items-center justify-between border-l-transparent ${
                      id === navItem.id
                        ? "text-primary font-bold"
                        : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    <span>{navItem.name}</span>
                    {id === navItem.id && <span className="text-secondary font-bold">●</span>}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Consultation CTA */}
            <div className="bg-primary text-white rounded-2xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <h3 className="text-headline-md text-base font-light">Establish Your Mandate</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Connect with our regulatory compliance and strategic advisory team to examine entry or expansion blueprints.
                </p>
                <div className="pt-4 space-y-3">
                  <Link href="/contact" className="block">
                    <button className="w-full bg-white text-primary hover:bg-secondary-fixed py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </button>
                  </Link>
                  <a href="tel:+919791007887" className="w-full border border-white/20 hover:bg-white/5 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Counsel</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
