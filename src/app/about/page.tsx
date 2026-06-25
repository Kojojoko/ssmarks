import { Shield, Target, Compass, Award } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-10 space-y-24">
        
        {/* Header Hero Title */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span className="text-label-caps text-secondary uppercase tracking-[0.25em] block">
            About SS Marks
          </span>
          <h1 className="text-headline-lg text-primary font-light leading-tight">
            Supporting Startups, Entrepreneurs, and Established Companies.
          </h1>
          <p className="text-body-md text-on-surface-variant leading-relaxed">
            We are a comprehensive business solutions provider dedicated to facilitating growth, managing regulatory liabilities, and streamlining financial and logistics architectures in India.
          </p>
        </div>

        {/* Corporate Profile Image & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="col-span-1 lg:col-span-6 overflow-hidden rounded-2xl">
            <img
              src="/images/SS-Marks-About-1.png"
              alt="SS Marks Corporate Meeting Room"
              className="w-full h-80 object-cover grayscale"
            />
          </div>
          <div className="col-span-1 lg:col-span-6 space-y-6">
            <h2 className="text-headline-md text-primary font-light">
              Precision in Business Frameworks.
            </h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              SS Marks is a comprehensive business solutions provider dedicated to supporting startups, entrepreneurs, and established companies with a wide range of professional services. Our expertise spans Consultancy and Advisory Services, Legal and Regulatory Compliance Services, Accounting and Financial Compliance Services, Market Research and Business Development Services, HR and Allied Compliance Services, Technology Related Services, Property Management and Real Estate Services, and Logistics and Supply Chain Management.
            </p>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              With a focus on accuracy, efficiency, and client satisfaction, we offer accurate solutions that help businesses stay compliant, competitive, and growth-ready in a dynamic market environment.
            </p>
          </div>
        </div>

        {/* Mission & Vision cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-primary/10 text-primary flex items-center justify-center rounded-full">
              <Target className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="text-headline-sm text-primary font-light">Our Mission</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              To be the trusted partner for businesses and individuals by delivering seamless, compliant, and growth-focused solutions that simplify India's complex business landscape.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-10 h-10 bg-primary/10 text-primary flex items-center justify-center rounded-full">
              <Compass className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="text-headline-sm text-primary font-light">Our Vision</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              To create a business-friendly ecosystem where global enterprises, startups, and investors can expand, operate, and innovate effortlessly in India.
            </p>
          </div>
        </div>

        {/* Corporate Competencies */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <h2 className="text-headline-md text-primary font-light">Why Enterprise Leaders Partner With Us</h2>
            <p className="text-xs text-on-surface-variant">
              We match international service delivery expectations with detailed Indian regulatory mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 text-center md:text-left">
              <span className="text-sm font-mono text-secondary block">01</span>
              <h4 className="text-base font-light text-primary">End-to-End Execution</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">From business registration to daily operations, we handle everything.</p>
            </div>
            <div className="space-y-4 text-center md:text-left">
              <span className="text-sm font-mono text-secondary block">02</span>
              <h4 className="text-base font-light text-primary">Seasoned Experts</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">A team of seasoned consultants, legal experts, and financial advisors at your service.</p>
            </div>
            <div className="space-y-4 text-center md:text-left">
              <span className="text-sm font-mono text-secondary block">03</span>
              <h4 className="text-base font-light text-primary">Global Standards, Local Mastery</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">We understand international business needs while mastering Indian regulations.</p>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="bg-primary text-white rounded-2xl p-12 space-y-6 md:space-y-0 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_2rem] pointer-events-none" />
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <h3 className="text-headline-md text-white font-light">Ready to scale your business in India?</h3>
            <p className="text-xs text-white/70">Connect with an advisory partner today for a consultation on compliance and entry blueprints.</p>
          </div>
          <Link href="/contact" className="relative z-10 shrink-0">
            <button className="bg-white text-primary hover:bg-secondary-fixed px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all">
              Request Private Consult
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}
