"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Clock } from "lucide-react";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "consultancy-and-advisory",
    message: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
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
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setFormSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "consultancy-and-advisory",
      message: "",
    });
  };

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-10 space-y-20">
        
        {/* Header Title */}
        <div className="max-w-2xl">
          <span className="text-label-caps text-secondary uppercase tracking-[0.25em] mb-4 block">
            Partner With Us
          </span>
          <h1 className="text-headline-lg text-primary font-light leading-tight">
            Ready to Help. Let&apos;s Connect.
          </h1>
          <p className="text-body-md text-on-surface-variant mt-4 leading-relaxed">
            Please submit your regulatory, legal, or advisory inquiries below. A senior partner will contact you directly under strict client confidentiality.
          </p>
        </div>

        {/* Form and info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Form Area */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            {formSubmitted ? (
              <div className="text-center py-16 flex flex-col items-center">
                <CheckCircle className="w-16 h-16 text-secondary mb-6" />
                <h2 className="text-headline-md text-primary font-light mb-2">Request Transmitted</h2>
                <p className="text-xs text-on-surface-variant max-w-sm">
                  Your inquiry has been successfully transmitted. Our consulting team will review your mandate and respond shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-8 border border-primary hover:bg-surface-container-low px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary placeholder-primary/50 focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. Alistair Marks"
                    />
                    {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                      Professional Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary placeholder-primary/50 focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. partner@firm.com"
                    />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary placeholder-primary/50 focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. +91 94454 26711"
                    />
                    {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary placeholder-primary/50 focus:outline-none rounded-2xl transition-all"
                      placeholder="e.g. Marks Industries"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                    Primary Service Focus
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary focus:outline-none rounded-2xl transition-all appearance-none"
                  >
                    <option value="consultancy-and-advisory">Consultancy and Advisory Services</option>
                    <option value="legal-and-regulatory">Legal and Regulatory Compliance</option>
                    <option value="accounting-and-financial">Accounting and Financial Compliance</option>
                    <option value="market-research">Market Research & Development</option>
                    <option value="hr-and-allied-compliance">HR and Allied Compliance</option>
                    <option value="technology-related">Technology related Services</option>
                    <option value="property-management">Property & Real Estate Services</option>
                    <option value="logistics-and-supply-chain">Logistics & Supply Chain Management</option>
                  </select>
                </div>

                <div>
                  <label className="text-label-caps text-[10px] text-primary block mb-2 uppercase tracking-wider font-semibold">
                    Message / Case Scope *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full bg-white/40 focus:bg-white/60 px-4 py-3.5 text-sm text-primary placeholder-primary/50 focus:outline-none rounded-2xl transition-all resize-none"
                    placeholder="Provide details on target markets, audit requirements, or logistics needs..."
                  />
                  {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary hover:bg-secondary font-bold py-4 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Submit Advisory Request
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Info Side panel */}
          <div className="col-span-1 lg:col-span-5 space-y-12">
            
            {/* Quick Contacts */}
            <div className="space-y-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary pb-3">
                Communications Hub
              </h3>
              
              <div className="space-y-4">
                <a href="tel:+919445426711" className="flex items-center gap-4 text-on-surface-variant hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Mobile Helpline</span>
                    <span className="text-sm font-semibold text-primary">+91 94454 26711</span>
                  </div>
                </a>

                <a href="tel:+919791007887" className="flex items-center gap-4 text-on-surface-variant hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Direct Desk</span>
                    <span className="text-sm font-semibold text-primary">+91 97910 07887</span>
                  </div>
                </a>

                <a href="mailto:contact@ssmarks.com" className="flex items-center gap-4 text-on-surface-variant hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Client Relations</span>
                    <span className="text-sm font-semibold text-primary">contact@ssmarks.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-on-surface-variant">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Working Hours</span>
                    <span className="text-sm font-semibold text-primary font-mono">Mon - Sat: 09:00 - 18:00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary pb-3">
                Corporate Directory
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Office 1 (Registered)</span>
                    <p className="text-xs text-primary leading-relaxed mt-1">
                      No. 5/3, II Floor, Pushpa Nagar Main Road,<br />
                      Nungambakkam, Chennai - 600034,<br />
                      Tamil Nadu, India.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start pt-4">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-on-surface-variant/70 block uppercase tracking-wider font-semibold">Office 2 (Administrative)</span>
                    <p className="text-xs text-primary leading-relaxed mt-1">
                      No. 2/4, II Floor, Pushpa Nagar Main Road,<br />
                      Nungambakkam, Chennai - 600034,<br />
                      Tamil Nadu, India.
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href="https://maps.app.goo.gl/3zW7nDkSbi8NdnZj7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-primary hover:bg-secondary text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Open Google Maps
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
