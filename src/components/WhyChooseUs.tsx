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
    <section className="bg-surface-container-low py-section-gap transition-all duration-1000 ease-out">
      <div className="max-w-container-max mx-auto px-margin-desktop text-center">
        <span className="font-label-caps text-label-caps text-primary mb-6 block text-xs font-bold tracking-widest">
          UNMATCHED SERVICE
        </span>
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-16">
          Why Choose Luxury Car India?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className="p-12 glass-panel group hover:-translate-y-2 transition-all duration-500 text-center flex flex-col items-center"
            >
              <span className="material-symbols-outlined text-4xl text-primary mb-6">
                {feature.icon}
              </span>
              <h3 className="font-headline-md text-2xl text-on-surface mb-4">
                {feature.title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
