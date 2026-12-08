import React from "react";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: "verified_user",
    title: "100% Verified",
    description: "Every vehicle undergoes a 250-point inspection by our master technicians.",
  },
  {
    icon: "payments",
    title: "Direct Pricing",
    description: "Zero dealer commission. Transparent pricing between buyer and seller.",
  },
  {
    icon: "smart_toy",
    title: "AI Concierge",
    description: "Smart matching and advisory for your specific lifestyle and needs.",
  },
  {
    icon: "engineering",
    title: "Expert Inspection",
    description: "Unbiased health reports delivered digitally to your private dashboard.",
  },
  {
    icon: "description",
    title: "Documentation",
    description: "End-to-end management of transfers, registration, and tax filings.",
  },
  {
    icon: "account_balance",
    title: "Hassle-free Finance",
    description: "Exclusive rates for luxury vehicle financing through our banking partners.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FFE0EB] py-section-gap transition-all duration-1000 ease-out border-y border-[#BE2C55]/25">
      <div className="max-w-container-max mx-auto px-margin-desktop text-center">
        <span className="font-label-caps text-label-caps text-[#BE2C55] mb-6 block text-xs font-bold tracking-widest">
          UNMATCHED SERVICE
        </span>
        <h2 className="font-headline-lg text-headline-lg text-[#2A0C1B] mb-16">
          Why Choose Luxury Car India?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className="p-12 bg-[#2A0C1B] border border-[#BE2C55]/35 shadow-[0_16px_38px_rgba(42,12,27,0.22)] rounded-2xl group hover:-translate-y-2 hover:border-[#BE2C55] transition-all duration-500 text-center flex flex-col items-center"
            >
              <span className="material-symbols-outlined text-4xl text-[#FF6B96] mb-6">
                {feature.icon}
              </span>
              <h3 className="font-headline-md text-2xl text-[#FFE0EB] mb-4">
                {feature.title}
              </h3>
              <p className="text-[#F3C4D5] text-sm leading-relaxed max-w-xs">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

