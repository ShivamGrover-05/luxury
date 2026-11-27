"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E5DACB]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer group"
      >
        <span className="text-xs font-semibold text-on-surface/85 group-hover:text-on-surface transition-colors">{q}</span>
        <span className="material-symbols-outlined text-primary shrink-0 text-sm transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>expand_more</span>
      </button>
      {open && (
        <p className="text-[11px] text-on-surface-variant/65 leading-relaxed pb-5 font-medium animate-fade-in">
          {a}
        </p>
      )}
    </div>
  );
}

// ─── Inspection Category Card ─────────────────────────────────────────────────
function CategoryCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="group bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-7 hover:border-primary/30 transition-all duration-300 space-y-4">
      <div className="w-10 h-10 rounded-full bg-primary/10 border border-[#DFD2C0] flex items-center justify-center group-hover:bg-primary/15 transition-colors">
        <span className="material-symbols-outlined text-primary text-base">{icon}</span>
      </div>
      <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-on-surface">{title}</h4>
      <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}

// ─── Score Bar ────────────────────────────────────────────────────────────────
function ScoreBar({ label, val, best }: { label: string; val: number; best?: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-[9px] font-bold font-label-caps tracking-widest">
        <span className="text-on-surface-variant/50">{label.toUpperCase()}</span>
        <span className={best ? "text-primary" : "text-on-surface/70"}>{val}%{best ? " ★" : ""}</span>
      </div>
      <div className="w-full h-1.5 bg-[#FAF7F2] rounded overflow-hidden">
        <div
          className={`h-full rounded transition-all duration-700 ${best ? "bg-primary" : "bg-primary/50"}`}
          style={{ width: `${val}%` }}
        />
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "What does the 250+ point inspection include?",
    a: "Our inspection covers 8 major categories: Exterior, Interior, Engine & Mechanical, Transmission, Suspension & Steering, Brakes, Tyres & Wheels, and Electrical & Electronics. Within each category, individual components are assessed and documented."
  },
  {
    q: "How long does an inspection take?",
    a: "A complete 250+ point inspection typically takes 3–5 hours depending on the vehicle. Road testing adds additional time. You will receive a detailed digital report after the process is complete."
  },
  {
    q: "Who performs the inspection?",
    a: "Inspections are conducted by qualified automotive technicians with experience in premium and luxury vehicles. Each inspector follows a standardised process to ensure consistency across all vehicles."
  },
  {
    q: "Will I receive a digital report?",
    a: "Yes. After inspection, you will receive a comprehensive digital inspection report documenting every checkpoint, scores, findings and observations. The report is accessible online."
  },
  {
    q: "What happens if an issue is found?",
    a: "Any observations — whether minor or requiring attention — are documented transparently in the inspection report. Sellers and buyers both receive access to the full findings, which helps facilitate an informed transaction."
  },
  {
    q: "Does inspection guarantee the condition of a vehicle?",
    a: "The inspection documents the observed condition of the vehicle at the time of inspection. It is not a guarantee of future performance. We aim to provide accurate, transparent information to help buyers and sellers make informed decisions."
  },
  {
    q: "Can I request an inspection before buying?",
    a: "Yes. If you are considering a specific vehicle listed on Luxury Car India, you can request an inspection before making a buying decision. Contact our team to arrange this."
  },
  {
    q: "Are document checks included?",
    a: "Our process includes a review of key vehicle documents including the Registration Certificate (RC), VIN, insurance and ownership history, subject to document availability. Document review is separate from the physical vehicle inspection."
  }
];

export default function InspectionPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingVehicle, setBookingVehicle] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const categoryScores = [
    { label: "Exterior", val: 95 },
    { label: "Interior", val: 94 },
    { label: "Engine", val: 93 },
    { label: "Transmission", val: 96, best: true },
    { label: "Suspension", val: 89 },
    { label: "Brakes", val: 94 },
    { label: "Tyres", val: 91 },
    { label: "Electrical", val: 97, best: true },
  ];

  return (
    <div className="min-h-screen bg-background text-[#082622] relative">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/25" />

        <div className="relative max-w-container-max mx-auto px-margin-desktop pt-32 pb-16 w-full">
          <div className="max-w-2xl space-y-8">
            <span className="font-label-caps text-xs tracking-[0.25em] font-bold text-primary block uppercase">
              LUXURY CAR INDIA — CERTIFICATION
            </span>
            <h1 className="font-sans text-4xl md:text-5xl lg:text-[54px] font-bold uppercase leading-[1.04] tracking-tight text-on-surface">
              KNOW THE CAR<br />
              <span className="bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] bg-clip-text text-transparent">
                BEFORE YOU BUY IT
              </span>
            </h1>
            <p className="text-sm text-on-surface-variant/75 font-medium leading-relaxed max-w-lg">
              Every detail matters when you're buying a luxury car. Our comprehensive inspection process helps you understand the vehicle before you make a decision.
            </p>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary tracking-tight">250+ INSPECTION CHECKPOINTS</div>
              <div className="font-label-caps text-[10px] tracking-[0.2em] text-on-surface-variant/50 font-bold">
                MECHANICAL • ELECTRICAL • INTERIOR • EXTERIOR
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
              >
                BOOK AN INSPECTION →
              </button>
              <a
                href="/cars/car-1/report"
                className="border border-primary/40 text-primary font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:bg-primary/10 hover:border-primary transition-all cursor-pointer uppercase"
              >
                VIEW SAMPLE REPORT
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCORE SUMMARY ─────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left: headline */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">THE STANDARD</span>
              <h2 className="font-sans text-3xl md:text-4xl lg:text-[42px] font-bold uppercase leading-tight text-on-surface tracking-tight">
                ONE CAR.<br />250+ CHECKS.
              </h2>
              <p className="text-xs text-on-surface-variant/60 font-medium leading-relaxed max-w-sm">
                Every inspection follows our standardised 250+ checkpoint process across 8 major vehicle categories. Results are documented transparently in a digital report.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { val: "250+", label: "Checkpoints" },
                  { val: "8", label: "Categories" },
                  { val: "100%", label: "Digital Report" },
                ].map(s => (
                  <div key={s.label} className="text-center p-4 bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-xl">
                    <div className="text-xl font-bold text-primary">{s.val}</div>
                    <div className="font-label-caps text-[8px] tracking-widest text-on-surface-variant/40 font-bold mt-1">{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: circular gauge + bars */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DFD2C0] rounded-2xl p-8 lg:p-10 shadow-2xl space-y-8">
              <div className="flex flex-col sm:flex-row items-center gap-8">
                {/* Circular Score */}
                <div className="relative w-36 h-36 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#1a1a1a" strokeWidth="8" />
                    <circle
                      cx="60" cy="60" r="50" fill="none"
                      stroke="#D4AF37" strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 50}`}
                      strokeDashoffset={`${2 * Math.PI * 50 * (1 - 0.92)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-light text-primary tracking-tighter leading-none">92</span>
                    <span className="text-[8px] text-on-surface-variant/40 font-label-caps tracking-wider">/100</span>
                  </div>
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="bg-primary text-black px-3 py-1 rounded font-label-caps text-[8px] font-bold tracking-widest">EXCELLENT CONDITION</span>
                  <p className="text-[10px] text-on-surface-variant/50 font-medium leading-relaxed max-w-xs">
                    Example score for illustration. Actual scores vary per vehicle based on findings.
                  </p>
                </div>
              </div>

              {/* Category bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-[#E5DACB] pt-8">
                {categoryScores.map(s => (
                  <ScoreBar key={s.label} label={s.label} val={s.val} best={s.best} />
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-[9px] font-bold font-label-caps tracking-widest select-none pt-2 border-t border-[#E5DACB]">
                <span className="flex items-center gap-1.5"><span className="text-green-500">✓</span> PASSED</span>
                <span className="flex items-center gap-1.5"><span className="text-amber-500">⚠</span> ATTENTION REQUIRED</span>
                <span className="flex items-center gap-1.5"><span className="text-on-surface-variant/30">✕</span> FAILED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE INSPECT ───────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-14">
          <div className="space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">INSPECTION CATEGORIES</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">WHAT WE INSPECT</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "directions_car", title: "EXTERIOR", desc: "Paint, panels, lights, glass, body condition and signs of repair or repainting." },
              { icon: "airline_seat_recline_normal", title: "INTERIOR", desc: "Seats, dashboard, electronics, climate control, infotainment and overall cabin condition." },
              { icon: "settings", title: "ENGINE", desc: "Engine performance, fluids, leaks, battery health, cooling system and diagnostic scan." },
              { icon: "swap_horiz", title: "TRANSMISSION", desc: "Gear engagement, shifting smoothness, transmission behaviour and electronic diagnostics." },
              { icon: "speed", title: "SUSPENSION", desc: "Shock absorbers, springs, control arms, steering components, bushes and alignment." },
              { icon: "emergency_heat", title: "BRAKES", desc: "Brake pad thickness, disc condition, fluid level, ABS systems and braking performance." },
              { icon: "tire_repair", title: "TYRES & WHEELS", desc: "Tyre tread depth, rubber condition, alloy wheels, alignment check and spare tyre." },
              { icon: "bolt", title: "ELECTRICAL", desc: "Lighting systems, parking sensors, cameras, infotainment, warning systems and electronics." },
            ].map(c => <CategoryCard key={c.title} {...c} />)}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-16">
          <div className="text-center space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">THE PROCESS</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">HOW INSPECTION WORKS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { n: "01", icon: "event", title: "BOOK", desc: "Choose a vehicle and request an inspection through Luxury Car India." },
              { n: "02", icon: "fact_check", title: "INSPECT", desc: "Our inspection process checks 250+ vehicle checkpoints across all major systems." },
              { n: "03", icon: "verified_user", title: "VERIFY", desc: "Relevant vehicle and document information is reviewed and cross-referenced." },
              { n: "04", icon: "description", title: "REPORT", desc: "Receive a detailed digital inspection report with findings, scores and observations." },
            ].map((s, i) => (
              <div key={s.n} className="relative text-center space-y-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/25 flex flex-col items-center justify-center mx-auto gap-0.5">
                    <span className="material-symbols-outlined text-primary text-lg">{s.icon}</span>
                    <span className="font-label-caps text-[7px] tracking-widest text-primary/60 font-bold">{s.n}</span>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-px bg-primary/10" />
                  )}
                </div>
                <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-on-surface">{s.title}</h4>
                <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed max-w-[180px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-4 rounded-full hover:scale-[1.02] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.15)]"
            >
              BOOK AN INSPECTION →
            </button>
          </div>
        </div>
      </section>

      {/* ── REPORT PREVIEW ────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left heading */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">SAMPLE REPORT</span>
              <h2 className="font-headline-lg text-3xl text-on-surface font-bold leading-snug">YOUR INSPECTION REPORT</h2>
              <p className="text-xs text-on-surface-variant/55 font-medium leading-relaxed">
                Each inspection generates a detailed digital report. All findings — including minor observations — are documented transparently.
              </p>
              <div className="flex flex-col gap-3 pt-4 text-[10px] font-bold font-label-caps tracking-widest select-none">
                <span className="flex items-center gap-2.5 text-green-500"><span>✓</span><span className="text-on-surface">PASSED — No issues found</span></span>
                <span className="flex items-center gap-2.5 text-amber-500"><span>⚠</span><span className="text-on-surface">ATTENTION — Minor observation noted</span></span>
                <span className="flex items-center gap-2.5 text-on-surface-variant/30"><span>✕</span><span className="text-on-surface">FAILED — Issue requires attention</span></span>
              </div>
              <a
                href="/cars/car-1/report"
                className="block font-label-caps text-[10px] tracking-widest text-primary hover:underline font-bold uppercase cursor-pointer"
              >
                VIEW FULL SAMPLE REPORT →
              </a>
            </div>

            {/* Right: report card mock */}
            <div className="lg:col-span-8 space-y-5">
              {/* Score header */}
              <div className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-2xl p-8 shadow-2xl flex flex-col sm:flex-row items-center gap-8">
                <div className="relative w-28 h-28 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1a1a" strokeWidth="7" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#D4AF37" strokeWidth="7" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * 0.08}`} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-light text-primary">92</span>
                    <span className="text-[7px] text-on-surface-variant/40 font-label-caps">/100</span>
                  </div>
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-lg font-bold text-on-surface">Overall Score</div>
                  <div className="text-[9px] font-label-caps tracking-widest text-primary font-bold">EXCELLENT CONDITION</div>
                  <div className="text-[9px] text-on-surface-variant/40 font-medium">250 checkpoints assessed • 19 August 2026</div>
                </div>
              </div>

              {/* Category scores */}
              <div className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-7 space-y-5">
                <span className="font-label-caps text-[9px] tracking-widest text-primary/60 font-bold block">CATEGORY BREAKDOWN</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {categoryScores.map(s => (
                    <ScoreBar key={s.label} label={s.label} val={s.val} best={s.best} />
                  ))}
                </div>
              </div>

              {/* Detailed Findings — Brakes */}
              <div className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">BRAKES</span>
                  <span className="text-amber-500 font-label-caps text-[8px] font-bold tracking-widest">⚠ ATTENTION REQUIRED</span>
                </div>
                <div className="grid grid-cols-2 gap-6 text-xs font-semibold">
                  <div className="space-y-1.5">
                    <span className="text-on-surface-variant/40 text-[10px] block font-medium">FRONT BRAKE PADS</span>
                    <div className="w-full h-1.5 bg-[#FAF7F2] rounded overflow-hidden">
                      <div className="h-full bg-amber-500/70 rounded" style={{ width: "65%" }} />
                    </div>
                    <span className="text-amber-400 text-[10px] font-bold">65% REMAINING</span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-on-surface-variant/40 text-[10px] block font-medium">REAR BRAKE PADS</span>
                    <div className="w-full h-1.5 bg-[#FAF7F2] rounded overflow-hidden">
                      <div className="h-full bg-primary/70 rounded" style={{ width: "72%" }} />
                    </div>
                    <span className="text-on-surface/80 text-[10px] font-bold">72% REMAINING</span>
                  </div>
                </div>
                <div className="text-[10px] border-t border-[#E5DACB] pt-4 text-on-surface-variant/60 font-medium leading-relaxed">
                  <span className="text-primary font-bold font-label-caps tracking-wider block mb-1">RECOMMENDATION</span>
                  Monitor brake pad wear during the next scheduled service interval.
                </div>
              </div>

              {/* Detailed Findings — Tyres */}
              <div className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">TYRES & WHEELS</span>
                  <span className="text-green-500 font-label-caps text-[8px] font-bold tracking-widest">✓ GOOD CONDITION</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-[9px] font-bold font-label-caps tracking-wider">
                  {[
                    { pos: "FRONT LEFT", val: 85 },
                    { pos: "FRONT RIGHT", val: 85 },
                    { pos: "REAR LEFT", val: 90 },
                    { pos: "REAR RIGHT", val: 90 },
                  ].map(t => (
                    <div key={t.pos} className="bg-[#FBF9F5] border border-[#E5DACB] rounded-lg p-3 space-y-2">
                      <span className="text-on-surface-variant/35 block text-[7.5px]">{t.pos}</span>
                      <div className="w-full h-1 bg-[#FAF7F2] rounded overflow-hidden">
                        <div className="h-full bg-primary/70 rounded" style={{ width: `${t.val}%` }} />
                      </div>
                      <span className="text-primary font-bold">{t.val}%</span>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] border-t border-[#E5DACB] pt-4 text-on-surface-variant/60 font-medium leading-relaxed">
                  Average tread depth approximately 87.5% across all four tyres. No sidewall damage or abnormal wear patterns observed.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DOCUMENT VERIFICATION ─────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-14">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">BEYOND THE CAR</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">MORE THAN JUST A CAR INSPECTION</h2>
            <p className="text-xs text-on-surface-variant/55 font-medium leading-relaxed">
              Our process also includes a review of key vehicle documents, separate from the physical inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Physical Inspection */}
            <div className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">directions_car</span>
                <h4 className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">PHYSICAL INSPECTION</h4>
              </div>
              <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed">Hands-on assessment of the vehicle covering all mechanical, electrical, interior and exterior components.</p>
              <div className="space-y-2.5 text-[10px] font-bold font-label-caps tracking-wider text-primary/80">
                {["Exterior condition", "Interior condition", "Engine & mechanicals", "Transmission", "Suspension & brakes", "Tyres & wheels", "Electrical systems"].map(item => (
                  <div key={item} className="flex items-center gap-2"><span className="text-primary">✓</span><span>{item.toUpperCase()}</span></div>
                ))}
              </div>
            </div>

            {/* Document Verification */}
            <div className="bg-[#FFFFFF]/60 border border-[#DFD2C0] rounded-2xl p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">description</span>
                <h4 className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">DOCUMENT VERIFICATION</h4>
              </div>
              <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed">Review of key documents to verify vehicle identity, ownership and legal standing — subject to document availability.</p>
              <div className="space-y-2.5 text-[10px] font-bold font-label-caps tracking-wider text-primary/80">
                {["RC Verification", "VIN Verification", "Insurance Verification", "Ownership Verification", "Service History Review", "Diagnostic Scan"].map(item => (
                  <div key={item} className="flex items-center gap-2"><span className="text-primary">✓</span><span>{item.toUpperCase()}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY IT MATTERS ────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB]">
        <div className="max-w-container-max mx-auto px-margin-desktop space-y-14">
          <div className="text-center space-y-3">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">BUYER CONFIDENCE</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">BUY WITH MORE CONFIDENCE</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "visibility",
                title: "KNOW THE CONDITION",
                desc: "Understand the actual condition of the vehicle before committing to a purchase decision."
              },
              {
                icon: "zoom_in",
                title: "SEE THE DETAILS",
                desc: "Review individual inspection findings instead of relying solely on a seller's description."
              },
              {
                icon: "balance",
                title: "MAKE A BETTER DECISION",
                desc: "Compare condition, price and service history together for a more complete picture."
              },
            ].map(b => (
              <div key={b.title} className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-8 space-y-5 hover:border-primary/25 transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-[#DFD2C0] flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-primary text-xl">{b.icon}</span>
                </div>
                <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-on-surface">{b.title}</h4>
                <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUYER CTA ─────────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#DFD2C0] bg-[#FFFFFF]">
        <div className="max-w-container-max mx-auto px-margin-desktop text-center space-y-8">
          <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">GET STARTED</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">FOUND A CAR YOU LIKE?</h2>
          <p className="text-xs text-on-surface-variant/60 font-medium">Get it inspected before you make your decision.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-12 py-5 rounded-full hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
            >
              BOOK INSPECTION →
            </button>
            <a
              href="/browse"
              className="border border-primary/40 text-primary font-label-caps text-xs font-bold tracking-[0.18em] px-12 py-5 rounded-full hover:bg-primary/10 hover:border-primary transition-all cursor-pointer uppercase"
            >
              BROWSE VERIFIED CARS
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-section-gap border-t border-[#E5DACB]">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">FAQ</span>
            <h2 className="font-headline-lg text-2xl text-on-surface font-bold leading-snug">INSPECTION QUESTIONS</h2>
            <p className="text-xs text-on-surface-variant/55 font-medium leading-relaxed">Answers to the most common questions about our inspection process.</p>
          </div>
          <div className="lg:col-span-8">
            {FAQS.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── BOOKING MODAL ─────────────────────────────────────────────────── */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFFFFF]/90 backdrop-blur-sm p-6 animate-fade-in">
          <div className="w-full max-w-md bg-[#FFFFFF] border border-primary/30 rounded-2xl p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-[#E5DACB]">
              <span className="font-label-caps text-xs tracking-widest font-bold text-on-surface">BOOK AN INSPECTION</span>
              <button onClick={() => { setBookingOpen(false); setBookingSubmitted(false); }} className="w-7 h-7 rounded-full border border-[#DFD2C0] flex items-center justify-center text-on-surface/70 hover:text-primary cursor-pointer">
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="text-center space-y-5 py-6">
                <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto text-2xl text-primary">✓</div>
                <h4 className="font-headline-md text-lg text-on-surface font-bold">INSPECTION REQUESTED</h4>
                <p className="text-xs text-on-surface-variant/60 font-medium leading-relaxed">Our team will contact you within 24 hours to confirm your inspection slot.</p>
                <button onClick={() => { setBookingOpen(false); setBookingSubmitted(false); }} className="bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest px-8 py-3 rounded-xl cursor-pointer uppercase">
                  CLOSE
                </button>
              </div>
            ) : (
              <>
                <p className="text-[10px] text-on-surface-variant/60 font-medium">Our team will contact you to confirm inspection details and availability.</p>
                <div className="space-y-4">
                  {[
                    { label: "YOUR NAME", val: bookingName, set: setBookingName, ph: "Enter full name", type: "text" },
                    { label: "MOBILE NUMBER", val: bookingPhone, set: setBookingPhone, ph: "+91 98765 43210", type: "tel" },
                    { label: "VEHICLE (OPTIONAL)", val: bookingVehicle, set: setBookingVehicle, ph: "e.g. BMW X5, car listing ID", type: "text" },
                  ].map(f => (
                    <div key={f.label} className="flex flex-col gap-2">
                      <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">{f.label}</span>
                      <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} className="bg-transparent border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    if (bookingName && bookingPhone) setBookingSubmitted(true);
                  }}
                  className="w-full bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest py-4 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase shadow-[0_2px_10px_rgba(212,175,55,0.2)]"
                >
                  REQUEST INSPECTION →
                </button>
                <p className="text-[8px] text-on-surface-variant/30 text-center font-medium">Your details are shared only with our inspection team.</p>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
