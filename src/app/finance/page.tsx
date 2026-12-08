"use client";

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── FAQ Item Accordion Component ───────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#FFE0EB]/15">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer group"
      >
        <span className="text-xs font-semibold text-[#FFE0EB] group-hover:text-[#FF6B96] transition-colors">{q}</span>
        <span className="material-symbols-outlined text-[#F3C4D5] shrink-0 text-sm transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>expand_more</span>
      </button>
      {open && (
        <p className="text-[11px] text-[#D99BB2] leading-relaxed pb-5 font-medium animate-fade-in">
          {a}
        </p>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "How is my EMI calculated?",
    a: "EMIs are calculated using the standard reducing balance formula based on your loan amount, interest rate, and chosen tenure. The values displayed on this page are indicative; final terms are subject to credit verification."
  },
  {
    q: "What down payment should I make?",
    a: "A higher down payment reduces the principal loan amount, which lowers your monthly EMI and overall interest cost. Lenders typically require a minimum of 10% to 20% of the vehicle value as down payment."
  },
  {
    q: "What loan tenure can I choose?",
    a: "Luxury Car India partners with institutions offering flexible repayment tenures ranging from 1 to 7 years. Shorter tenures incur less total interest, while longer tenures offer lower monthly EMIs."
  },
  {
    q: "Can I finance a pre-owned luxury car?",
    a: "Yes. Financing is widely available for pre-owned luxury vehicles up to a certain age limit (typically under 8–10 years old). Interest rates and loan-to-value ratios depend on the car's age and condition."
  },
  {
    q: "Does applying affect my credit score?",
    a: "Checking your indicative eligibility on our website does not affect your credit score. If you proceed with a formal application, the financing partner will conduct a credit pull, which may influence your score."
  },
  {
    q: "What documents are required?",
    a: "Generally, you need identity proof, address proof, income documents (salary slips, IT returns), and recent bank statements. Additional verification documents may be requested by individual lenders."
  },
  {
    q: "How long does the finance process take?",
    a: "Pre-approvals can happen within 24 to 48 hours once all documents are submitted. Final disbursal typically takes 3 to 5 business days after inspection and verification are completed."
  },
  {
    q: "Who provides the loan?",
    a: "Loans are facilitated and provided by leading banks and private financial institutions in India that specialise in premium automobile lending."
  }
];

export default function FinancePage() {
  // Calculator States
  const [carPrice, setCarPrice] = useState(7850000);
  const [downPayment, setDownPayment] = useState(1500000);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(5);

  // Computed Values
  const loanAmount = Math.max(0, carPrice - downPayment);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalRepayment, setTotalRepayment] = useState(0);

  // Form States
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [income, setIncome] = useState("");
  const [employment, setEmployment] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const calcRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loanAmount <= 0) {
      setEmi(0);
      setTotalInterest(0);
      setTotalRepayment(0);
      return;
    }
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    const calculatedEmi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const calculatedRepayment = calculatedEmi * n;
    const calculatedInterest = calculatedRepayment - loanAmount;

    setEmi(Math.round(calculatedEmi));
    setTotalInterest(Math.round(calculatedInterest));
    setTotalRepayment(Math.round(calculatedRepayment));
  }, [carPrice, downPayment, interestRate, tenureYears, loanAmount]);

  const formatRupee = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone && email) {
      setSubmitted(true);
    }
  };

  const scrollToCalculator = () => calcRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] relative">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#2A0C1B]">
        {/* Desktop Photo */}
        <div
          className="hidden md:block absolute inset-0 bg-cover bg-center md:bg-right bg-no-repeat"
          style={{ backgroundImage: "url('/photos/finance-hero-desktop.png')" }}
        />
        {/* Mobile Photo */}
        <div
          className="block md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/photos/finance-hero-mobile.png')" }}
        />
        {/* Responsive Midnight Navy Gradient Overlays */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#2A0C1B] via-[#2A0C1B]/88 to-transparent pointer-events-none" />
        <div className="block md:hidden absolute inset-0 bg-gradient-to-t from-[#2A0C1B] via-[#2A0C1B]/88 to-[#2A0C1B]/35 pointer-events-none" />

        <div className="relative max-w-container-max mx-auto px-margin-desktop pt-32 pb-16 w-full z-10">
          <div className="max-w-2xl space-y-8">
            <span className="font-label-caps text-xs tracking-[0.25em] font-bold text-[#FFE0EB] block uppercase">
              LUXURY CAR INDIA — FINANCE CONCIERGE
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-[54px] font-bold uppercase leading-[1.04] tracking-tight text-[#FFE0EB] animate-fade-in">
              MAKE YOUR<br />
              <span className="bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent">
                DREAM CAR YOURS
              </span>
            </h1>
            <p className="text-sm text-[#FFE0EB] font-medium leading-relaxed max-w-lg">
              Explore financing options for your next pre-owned luxury car with a simple, transparent process.
            </p>
            <div className="space-y-1">
              <div className="font-label-caps text-[10px] tracking-[0.2em] text-[#FF6B96] font-bold">
                FLEXIBLE TENURE • EMI CALCULATOR • FINANCE ASSISTANCE
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={scrollToCalculator}
                className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:brightness-105 hover:shadow-[0_4px_25px_rgba(245,158,11,0.45)] hover:scale-[1.02] transition-all cursor-pointer uppercase shadow-lg"
              >
                CALCULATE YOUR EMI →
              </button>
              <button
                onClick={scrollToForm}
                className="bg-[#3B1327]/80 border border-[#FFE0EB]/50 text-[#FFE0EB] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:bg-[#4D1933] hover:border-[#BE2C55] transition-all cursor-pointer uppercase shadow-xs"
              >
                CHECK FINANCE ELIGIBILITY
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── EMI CALCULATOR FEATURE ────────────────────────────────────────── */}
      <section ref={calcRef} className="py-section-gap border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="text-center space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">PLANNING</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">CALCULATE YOUR EMI</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-7 bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 space-y-8 shadow-xl">
              {/* Car Price */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold font-label-caps">
                  <span className="text-[#D99BB2]">CAR PRICE</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#FFE0EB] font-price-display">{formatRupee(carPrice)}</span>
                  </div>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="range"
                    min={1000000}
                    max={30000000}
                    step={100000}
                    value={carPrice}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setCarPrice(val);
                      if (downPayment > val) setDownPayment(Math.round(val * 0.2));
                    }}
                    className="flex-1 accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="number"
                    value={carPrice}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0;
                      setCarPrice(val);
                      if (downPayment > val) setDownPayment(Math.round(val * 0.2));
                    }}
                    className="w-32 bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-1.5 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] font-bold text-center"
                  />
                </div>
              </div>

              {/* Down Payment */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold font-label-caps">
                  <span className="text-[#D99BB2]">DOWN PAYMENT</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#FFE0EB] font-price-display">{formatRupee(downPayment)}</span>
                  </div>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="range"
                    min={Math.round(carPrice * 0.1)}
                    max={Math.round(carPrice * 0.8)}
                    step={50000}
                    value={downPayment}
                    onChange={(e) => setDownPayment(parseInt(e.target.value))}
                    className="flex-1 accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(parseInt(e.target.value) || 0)}
                    className="w-32 bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-1.5 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] font-bold text-center"
                  />
                </div>
              </div>

              {/* Interest Rate */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold font-label-caps">
                  <span className="text-[#D99BB2]">INTEREST RATE (INDICATIVE RATE)</span>
                  <span className="text-[#FFE0EB] font-bold">{interestRate}%</span>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="range"
                    min={7.5}
                    max={15.0}
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                    className="flex-1 accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="number"
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(parseFloat(e.target.value) || 7.5)}
                    className="w-32 bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-1.5 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] font-bold text-center"
                  />
                </div>
              </div>

              {/* Tenure Selection */}
              <div className="space-y-3">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-[#F3C4D5] block">LOAN TENURE</span>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map(yr => (
                    <button
                      key={yr}
                      onClick={() => setTenureYears(yr)}
                      className={`py-2 px-1 rounded-lg border font-label-caps text-[8.5px] font-bold tracking-wider cursor-pointer text-center transition-all ${
                        tenureYears === yr ? "bg-[#BE2C55] text-[#FFE0EB] border-transparent" : "border-[#FFE0EB]/25 bg-[#210915] text-[#F3C4D5] hover:border-[#BE2C55]"
                      }`}
                    >
                      {yr} {yr === 1 ? "YR" : "YRS"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Outputs Panel */}
            <div className="lg:col-span-5 bg-[#3B1327] border border-[#FFE0EB]/25 rounded-2xl p-8 shadow-2xl space-y-6">
              <div className="text-center pb-6 border-b border-[#FFE0EB]/15 space-y-2">
                <span className="font-label-caps text-[9px] tracking-widest text-[#F3C4D5] font-bold">ESTIMATED EMI</span>
                <div className="text-3xl font-bold text-[#FFE0EB]">{formatRupee(emi)} <span className="text-xs text-[#D99BB2] font-medium">/ month</span></div>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <div className="flex justify-between">
                  <span className="text-[#D99BB2]">Loan Amount</span>
                  <span className="text-[#FFE0EB] font-bold">{formatRupee(loanAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D99BB2]">Estimated Interest</span>
                  <span className="text-[#FFE0EB] font-bold">{formatRupee(totalInterest)}</span>
                </div>
                <div className="flex justify-between border-t border-[#FFE0EB]/15 pt-4">
                  <span className="text-[#D99BB2]">Total Repayment</span>
                  <span className="text-[#FF6B96] font-bold">{formatRupee(totalRepayment)}</span>
                </div>
              </div>

              <p className="text-[8.5px] text-[#D99BB2] font-medium leading-relaxed italic border-t border-[#FFE0EB]/15 pt-4">
                * EMI and interest figures are indicative and may vary based on lender, applicant profile, credit assessment and final terms.
              </p>

              <button
                onClick={scrollToForm}
                className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase shadow-md"
              >
                CHECK ELIGIBILITY →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINANCE OPTIONS ───────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">SERVICES</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">FINANCING OPTIONS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "STANDARD FINANCE", desc: "For buyers looking for straightforward vehicle financing options matching market norms." },
              { title: "FLEXIBLE TENURE", desc: "Choose a repayment period from 1 to 7 years that comfortably fits your financial budget planning." },
              { title: "PREMIUM VEHICLE FINANCE", desc: "Specialised financing support tailored for high-value luxury vehicles, subject to lender limits." }
            ].map(card => (
              <div key={card.title} className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-7 space-y-4 hover:border-[#BE2C55]/50 transition-all duration-300">
                <span className="material-symbols-outlined text-[#FF6B96] text-xl">account_balance</span>
                <h4 className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-[#FFE0EB]">{card.title}</h4>
                <p className="text-[11px] text-[#D99BB2] font-medium leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW FINANCE WORKS ─────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-16">
          <div className="text-center space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">THE STEPS</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">HOW FINANCE WORKS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { n: "01", icon: "directions_car", title: "CHOOSE YOUR CAR", desc: "Select any verified luxury vehicle from our catalog." },
              { n: "02", icon: "calculate", title: "CALCULATE", desc: "Estimate down payment and monthly EMI using our tool." },
              { n: "03", icon: "description", title: "APPLY", desc: "Submit your basic information for a lender eligibility scan." },
              { n: "04", icon: "task_alt", title: "COMPLETE PURCHASE", desc: "Once approved and finalised with the lender, close the purchase." },
            ].map((s, i) => (
              <div key={s.n} className="relative text-center space-y-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-[#210915] border border-[#FFE0EB]/35 flex flex-col items-center justify-center mx-auto gap-0.5">
                    <span className="material-symbols-outlined text-[#FF6B96] text-base">{s.icon}</span>
                    <span className="font-label-caps text-[7px] tracking-widest text-[#F3C4D5] font-bold">{s.n}</span>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-7 left-[calc(50%+28px)] w-[calc(100%-56px)] h-px bg-[#BE2C55]/20" />
                  )}
                </div>
                <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-[#FFE0EB]">{s.title}</h4>
                <p className="text-[11px] text-[#D99BB2] font-medium leading-relaxed max-w-[180px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ELIGIBILITY ASSESSMENT FORM ───────────────────────────────────── */}
      <section ref={formRef} className="py-section-gap border-t border-[#FFE0EB]/15" id="eligibility-form">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">ASSESSMENT</span>
              <h2 className="font-headline-lg text-3xl text-[#FFE0EB] font-bold leading-snug">CHECK YOUR FINANCE ELIGIBILITY</h2>
              <p className="text-xs text-[#D99BB2] font-medium leading-relaxed">
                Provide a few basic details to run an initial credit check assessment with our lending partners.
              </p>
              <div className="space-y-4 pt-4 border-t border-[#FFE0EB]/15 text-[9px] font-bold font-label-caps tracking-widest text-[#F3C4D5] select-none">
                <div>✓ Secure Application Processing</div>
                <div>✓ Checked Against Multiple Banks</div>
                <div>✓ Zero Direct Credit Score Impact</div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-8 bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 shadow-2xl">
              {submitted ? (
                <div className="text-center py-10 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#210915] border border-[#FFE0EB]/40 flex items-center justify-center mx-auto text-3xl text-[#FFE0EB] font-bold">✓</div>
                  <h3 className="font-headline-md text-2xl text-[#FFE0EB] font-bold">APPLICATION SUBMITTED</h3>
                  <p className="text-xs text-[#D99BB2] max-w-sm mx-auto leading-relaxed">
                    Thank you. Your assessment criteria has been successfully logged.
                  </p>
                  <div className="border border-[#FFE0EB]/20 rounded-xl p-5 bg-[#210915] text-left max-w-md mx-auto">
                    <p className="text-[10px] font-label-caps font-bold tracking-widest text-[#FF6B96] mb-1">WHAT HAPPENS NEXT?</p>
                    <p className="text-[11px] text-[#F3C4D5] font-medium">Your application will be assessed by our financing partner. A bank representative will call you within 24 to 48 hours.</p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest px-8 py-3.5 rounded-xl hover:scale-105 transition-transform cursor-pointer"
                  >
                    CALCULATE ANOTHER LOAN
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-bold">
                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">FULL NAME</span>
                      <input
                        required
                        type="text"
                        placeholder="Enter full name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">MOBILE NUMBER</span>
                      <input
                        required
                        type="tel"
                        placeholder="Enter 10-digit number"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">EMAIL ADDRESS</span>
                      <input
                        required
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">MONTHLY INCOME</span>
                      <input
                        type="number"
                        placeholder="e.g. 150000"
                        value={income}
                        onChange={e => setIncome(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">EMPLOYMENT TYPE</span>
                      <select
                        value={employment}
                        onChange={e => setEmployment(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] cursor-pointer"
                      >
                        <option value="" className="bg-[#3B1327]">Select type</option>
                        <option value="Salaried" className="bg-[#3B1327]">Salaried</option>
                        <option value="Self-employed" className="bg-[#3B1327]">Self-employed</option>
                        <option value="Business Owner" className="bg-[#3B1327]">Business Owner</option>
                        <option value="Professional" className="bg-[#3B1327]">Professional</option>
                        <option value="Other" className="bg-[#3B1327]">Other</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">CITY</span>
                      <input
                        type="text"
                        placeholder="e.g. Gurgaon"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                      />
                    </div>
                  </div>

                  <p className="text-[8.5px] text-[#D99BB2] leading-relaxed text-center pt-2">
                    * By clicking submit, you acknowledge that your application will be assessed by our financing partner. Final terms depend on lender criteria.
                  </p>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase shadow-md"
                  >
                    CHECK ELIGIBILITY →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── DOCUMENTS REQUIRED ────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">COMPLIANCE</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">DOCUMENTS YOU MAY NEED</h2>
            <p className="text-xs text-[#D99BB2] font-medium">Exact requirements may vary by lender and applicant profile.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: "badge", title: "IDENTITY", desc: "PAN / Aadhaar / passport or other accepted photo identity cards." },
              { icon: "home", title: "ADDRESS", desc: "Utility bill / passport or accepted proof of residence." },
              { icon: "payments", title: "INCOME", desc: "Salary slips / Form 16 / Income tax returns as applicable." },
              { icon: "account_balance_wallet", title: "BANKING", desc: "Bank statements showing transaction history for the last 6 months." },
              { icon: "description", title: "VEHICLE", desc: "Registration certificate (RC) and insurance copies." }
            ].map(doc => (
              <div key={doc.title} className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-xl p-5 hover:border-[#BE2C55]/40 transition-all text-center space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="material-symbols-outlined text-[#FF6B96] text-xl block">{doc.icon}</span>
                  <span className="font-label-caps text-[8.5px] tracking-widest font-bold text-[#FFE0EB] block">{doc.title}</span>
                </div>
                <p className="text-[10px] text-[#D99BB2] leading-relaxed font-medium mt-1">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION ──────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">ADVANTAGES</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">FINANCE BUILT AROUND YOUR CAR</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "trending_up",
                title: "TRANSPARENT CALCULATIONS",
                desc: "Understand your estimated EMI, interest bounds, and repayment amounts before applying."
              },
              {
                icon: "tune",
                title: "FLEXIBLE PLANNING",
                desc: "Compare down payment levels and loan tenure combinations to find your comfort level."
              },
              {
                icon: "support_agent",
                title: "EXPERT ASSISTANCE",
                desc: "Get concierge help understanding the pre-owned luxury car financing options available."
              }
            ].map(b => (
              <div key={b.title} className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 space-y-5 hover:border-[#BE2C55]/40 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-full bg-[#210915] border border-[#FFE0EB]/30 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[#FF6B96] text-xl">{b.icon}</span>
                </div>
                <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-[#FFE0EB]">{b.title}</h4>
                <p className="text-[11px] text-[#D99BB2] font-medium leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOP CARS WITH YOUR BUDGET ────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="text-center space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">COLLECTION</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">SHOP CARS WITH YOUR BUDGET</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 select-none">
            {[
              { label: "UNDER ₹25 LAKH", query: "under25" },
              { label: "₹25–50 LAKH", query: "25to50" },
              { label: "₹50 LAKH–₹1 CRORE", query: "50to100" },
              { label: "₹1 CRORE+", query: "over100" }
            ].map(card => (
              <a
                key={card.label}
                href={`/browse?budget=${card.query}`}
                className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 hover:border-[#BE2C55]/50 hover:scale-[1.02] transition-all text-center block space-y-3"
              >
                <span className="material-symbols-outlined text-[#FF6B96] text-lg block">directions_car</span>
                <span className="font-label-caps text-[10px] tracking-widest font-bold text-[#FFE0EB] block">{card.label}</span>
                <span className="text-[8.5px] text-[#F3C4D5] font-bold block">BROWSE IN BUDGET →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED FINANCE EXAMPLE ──────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
          <div className="space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">ILLUSTRATIVE CASE</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">FEATURED FINANCE EXAMPLE</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl overflow-hidden shadow-xl">
            {/* Left Image */}
            <div
              className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-[320px] bg-cover bg-center shrink-0"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80')" }}
            />
            {/* Right Details */}
            <div className="lg:col-span-6 p-8 space-y-6">
              <div>
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-[#F3C4D5] block mb-1">FEATURED VEHICLE</span>
                <h4 className="font-headline-md text-xl text-[#FFE0EB] font-bold">BMW X5 xDrive40i</h4>
                <p className="text-[10px] text-[#D99BB2] mt-1 font-semibold uppercase tracking-wider">₹78.50 Lakh</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <span className="text-[#D99BB2] block">Down Payment</span>
                  <span className="text-[#FFE0EB]">₹15 Lakh</span>
                </div>
                <div>
                  <span className="text-[#D99BB2] block">Loan Amount</span>
                  <span className="text-[#FFE0EB]">₹63.50 Lakh</span>
                </div>
                <div>
                  <span className="text-[#D99BB2] block">Tenure</span>
                  <span className="text-[#FFE0EB]">5 Years</span>
                </div>
                <div>
                  <span className="text-[#D99BB2] block">Indicative EMI</span>
                  <span className="text-[#FF6B96] font-bold">₹1.33 Lakh / month</span>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href="/cars/car-1"
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[9px] font-bold tracking-widest px-6 py-2.5 rounded-lg hover:scale-105 transition-transform cursor-pointer uppercase block"
                >
                  VIEW CAR →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">FAQ</span>
            <h2 className="font-headline-lg text-2xl text-[#FFE0EB] font-bold leading-snug">FINANCE QUESTIONS</h2>
            <p className="text-xs text-[#D99BB2] font-medium leading-relaxed font-sans">Common queries regarding automobile financing options.</p>
          </div>
          <div className="lg:col-span-8">
            {FAQS.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop text-center space-y-8">
          <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] block">GET STARTED</span>
          <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">READY TO FIND YOUR CAR?</h2>
          <p className="text-xs text-[#D99BB2] font-medium">Calculate your budget, explore verified cars and take the next step with confidence.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button
              onClick={scrollToCalculator}
              className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-[0.18em] px-12 py-5 rounded-full hover:scale-[1.02] hover:shadow-[0_4px_25px_rgba(190,44,85,0.45)] transition-all cursor-pointer uppercase shadow-lg"
            >
              CALCULATE EMI →
            </button>
            <a
              href="/browse"
              className="border border-[#FFE0EB]/40 text-[#FFE0EB] font-label-caps text-xs font-bold tracking-[0.18em] px-12 py-5 rounded-full hover:bg-[#45162D] hover:border-[#BE2C55] transition-all cursor-pointer uppercase"
            >
              BROWSE CARS
            </a>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Calculator bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-[#2A0C1B]/95 border-t border-[#FFE0EB]/20 backdrop-blur-md py-3.5 px-5 z-30 flex items-center justify-between gap-4 lg:hidden shadow-lg select-none">
        <div>
          <span className="font-label-caps text-[7.5px] tracking-widest text-[#F3C4D5] font-bold block">INDICATIVE EMI</span>
          <span className="text-xs font-bold text-[#FFE0EB]">{formatRupee(emi)} / mo</span>
        </div>
        <button
          onClick={scrollToCalculator}
          className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[9px] font-bold tracking-widest px-6 py-2.5 rounded-lg cursor-pointer uppercase"
        >
          CALCULATE EMI
        </button>
      </div>

      <Footer />
    </div>
  );
}

