import React from "react";

interface Step {
  num: number;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    num: 1,
    title: "Browse",
    desc: "Explore our curated marketplace of verified luxury assets.",
  },
  {
    num: 2,
    title: "Inspect",
    desc: "Get a professional 250-point health report on your chosen car.",
  },
  {
    num: 3,
    title: "Negotiate",
    desc: "Talk directly to the owner with our concierge facilitating.",
  },
  {
    num: 4,
    title: "Transfer",
    desc: "Secure payment and documentation handled by our legal team.",
  },
  {
    num: 5,
    title: "Delivery",
    desc: "Receive your dream car delivered in our private showroom carrier.",
  },
];

export default function Journey() {
  return (
    <section className="py-section-gap transition-all duration-1000 ease-out">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-24">
          The Seamless Journey
        </h2>
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-12">
          {/* Horizontal connecting line (hidden on mobile, visible on MD screens) */}
          <div className="absolute top-1/2 left-0 w-full hidden md:block -translate-y-12">
            <div className="timeline-line"></div>
          </div>
          {STEPS.map((step) => (
            <div key={step.num} className="relative z-10 text-center max-w-[200px]">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center font-headline-md mx-auto mb-6 shadow-xl text-lg font-bold border ${
                  step.num === 1 || step.num === 5
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-high border-primary text-primary"
                }`}
              >
                {step.num}
              </div>
              <h4 className="font-headline-md text-xl mb-2">{step.title}</h4>
              <p className="text-[12px] text-on-surface-variant leading-relaxed px-2">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
