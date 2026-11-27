"use client";

import React, { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Types ───────────────────────────────────────────────────────────────────
type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface FormData {
  // Step 1
  brand: string;
  model: string;
  variant: string;
  year: string;
  fuel: string;
  transmission: string;
  // Step 2
  regNumber: string;
  kms: string;
  owners: string;
  regState: string;
  exteriorColor: string;
  interiorColor: string;
  insuranceStatus: string;
  insuranceValid: string;
  // Step 3
  accidentHistory: string;
  serviceHistory: string;
  condition: string;
  modifications: string;
  modDesc: string;
  // Step 4 handled via file list
  // Step 5
  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;
  sellerCity: string;
  contactMethod: string;
  // Pricing
  askingPrice: string;
}

const BRANDS = ["BMW", "Mercedes-Benz", "Audi", "Porsche", "Land Rover", "Jaguar", "Lexus", "Volvo", "Bentley", "Ferrari", "Lamborghini", "Aston Martin", "Maserati", "Rolls-Royce", "Other"];
const YEARS = Array.from({ length: 15 }, (_, i) => String(2024 - i));
const STATES = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Telangana", "Haryana", "Gujarat", "Rajasthan", "West Bengal", "Kerala", "Other"];
const FAQS = [
  { q: "How much does it cost to list my car?", a: "Listing your car on Luxury Car India is free. Our team will discuss any premium services during the inspection process." },
  { q: "Do I need to get my car inspected?", a: "We strongly recommend it. A 250+ point inspection increases buyer confidence and helps achieve the best possible price for your vehicle." },
  { q: "How long does verification take?", a: "Verification typically takes 3–5 business days after inspection. Our team will keep you informed throughout the process." },
  { q: "Can I choose my selling price?", a: "Absolutely. You retain full control over your asking price. We may provide market guidance, but the final decision is always yours." },
  { q: "Will my personal phone number be visible?", a: "No. Your personal contact information is never displayed publicly. All buyer enquiries are managed securely through our platform." },
  { q: "How do buyer enquiries work?", a: "Interested buyers contact us through the platform. We screen serious enquiries and coordinate communication between both parties." },
  { q: "Can I remove my listing later?", a: "Yes. You can pause or remove your listing at any time through your seller dashboard. No commitment is required." },
  { q: "What documents are required?", a: "You will need the vehicle Registration Certificate (RC), insurance documents, and service history if available. Our team will guide you through document verification." },
];

const INITIAL_FORM: FormData = {
  brand: "", model: "", variant: "", year: "", fuel: "", transmission: "",
  regNumber: "", kms: "", owners: "", regState: "", exteriorColor: "", interiorColor: "", insuranceStatus: "", insuranceValid: "",
  accidentHistory: "", serviceHistory: "", condition: "", modifications: "No", modDesc: "",
  sellerName: "", sellerPhone: "", sellerEmail: "", sellerCity: "", contactMethod: "Phone",
  askingPrice: "",
};

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E5DACB]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer"
      >
        <span className="text-xs font-semibold text-on-surface/85">{q}</span>
        <span className="material-symbols-outlined text-primary shrink-0 text-sm">{open ? "expand_less" : "expand_more"}</span>
      </button>
      {open && <p className="text-[11px] text-on-surface-variant/65 leading-relaxed pb-5 font-medium">{a}</p>}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SellPage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [photos, setPhotos] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [listingId] = useState(`LCI-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof FormData, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      setPhotos(prev => [...prev, url]);
    });
  };

  const removePhoto = (idx: number) => setPhotos(prev => prev.filter((_, i) => i !== idx));

  const nextStep = () => {
    if (step < 6) setStep(prev => (prev + 1) as Step);
  };
  const prevStep = () => {
    if (step > 1) setStep(prev => (prev - 1) as Step);
  };

  const marketMin = form.askingPrice ? Math.max(10, parseFloat(form.askingPrice) - 8).toFixed(0) : null;
  const marketMax = form.askingPrice ? (parseFloat(form.askingPrice) + 6).toFixed(0) : null;

  const STEPS = ["Vehicle", "Details", "Condition", "Photos", "Seller", "Review"];

  // ─── Progress Bar ─────────────────────────────────────────────────────────
  const ProgressBar = () => (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-3">
        {STEPS.map((s, i) => {
          const stepNum = (i + 1) as Step;
          const done = step > stepNum;
          const active = step === stepNum;
          return (
            <div key={s} className="flex flex-col items-center gap-1 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold font-label-caps transition-all ${done ? "bg-primary text-black" : active ? "bg-primary/20 border border-primary text-primary" : "bg-white/5 border border-[#DFD2C0] text-on-surface-variant/30"}`}>
                {done ? "✓" : String(stepNum).padStart(2, "0")}
              </div>
              <span className={`font-label-caps text-[7px] tracking-widest font-bold hidden sm:block ${active ? "text-primary" : done ? "text-primary/60" : "text-on-surface-variant/30"}`}>{s.toUpperCase()}</span>
            </div>
          );
        })}
      </div>
      <div className="w-full h-0.5 bg-white/5 rounded">
        <div className="h-full bg-primary rounded transition-all duration-500" style={{ width: `${((step - 1) / 5) * 100}%` }} />
      </div>
    </div>
  );

  // ─── Step Renderers ────────────────────────────────────────────────────────
  const renderStep = () => {
    switch (step) {
      // ── STEP 1 ──────────────────────────────────────────────────────────────
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 01</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">TELL US ABOUT YOUR CAR</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "BRAND", key: "brand" as keyof FormData, opts: BRANDS },
                { label: "YEAR", key: "year" as keyof FormData, opts: YEARS },
              ].map(f => (
                <div key={f.key} className="flex flex-col gap-2">
                  <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">{f.label}</span>
                  <select value={form[f.key]} onChange={e => set(f.key, e.target.value)} className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary cursor-pointer">
                    <option value="">Select {f.label.toLowerCase()}</option>
                    {f.opts.map(o => <option key={o} value={o} className="bg-[#FBF9F5]">{o}</option>)}
                  </select>
                </div>
              ))}
              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">MODEL</span>
                <input value={form.model} onChange={e => set("model", e.target.value)} placeholder="e.g. X5, 911, E-Class" className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">VARIANT</span>
                <input value={form.variant} onChange={e => set("variant", e.target.value)} placeholder="e.g. xDrive40i M Sport" className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
              </div>
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary block">FUEL TYPE</span>
              <div className="flex flex-wrap gap-3">
                {["Petrol", "Diesel", "Hybrid", "Electric"].map(f => (
                  <button key={f} onClick={() => set("fuel", f)} className={`px-5 py-2.5 rounded-full border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form.fuel === f ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary block">TRANSMISSION</span>
              <div className="flex gap-3">
                {["Automatic", "Manual"].map(t => (
                  <button key={t} onClick={() => set("transmission", t)} className={`flex-1 py-3 rounded-xl border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form.transmission === t ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{t}</button>
                ))}
              </div>
            </div>
          </div>
        );

      // ── STEP 2 ──────────────────────────────────────────────────────────────
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 02</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">VEHICLE DETAILS</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "KILOMETRES DRIVEN", key: "kms" as keyof FormData, ph: "e.g. 18400", type: "number" },
                { label: "EXTERIOR COLOUR", key: "exteriorColor" as keyof FormData, ph: "e.g. Black Sapphire", type: "text" },
                { label: "INTERIOR COLOUR", key: "interiorColor" as keyof FormData, ph: "e.g. Cognac Leather", type: "text" },
                { label: "INSURANCE VALID UNTIL", key: "insuranceValid" as keyof FormData, ph: "", type: "month" },
              ].map(f => (
                <div key={f.key} className="flex flex-col gap-2">
                  <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">{f.label}</span>
                  <input type={f.type} value={form[f.key]} onChange={e => set(f.key, e.target.value)} placeholder={f.ph} className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
                </div>
              ))}
              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">REGISTRATION STATE</span>
                <select value={form.regState} onChange={e => set("regState", e.target.value)} className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary cursor-pointer">
                  <option value="">Select state</option>
                  {STATES.map(s => <option key={s} value={s} className="bg-[#FBF9F5]">{s}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">REGISTRATION NUMBER</span>
                <input value={form.regNumber} onChange={e => set("regNumber", e.target.value)} placeholder="e.g. HR26AA0000" className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
              </div>
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary block">NUMBER OF OWNERS</span>
              <div className="flex flex-wrap gap-3">
                {["1st Owner", "2nd Owner", "3rd Owner", "4+"].map(o => (
                  <button key={o} onClick={() => set("owners", o)} className={`px-5 py-2.5 rounded-full border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form.owners === o ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{o}</button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary block">INSURANCE STATUS</span>
              <div className="flex flex-wrap gap-3">
                {["Comprehensive", "Third Party", "Expired"].map(i => (
                  <button key={i} onClick={() => set("insuranceStatus", i)} className={`px-5 py-2.5 rounded-full border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form.insuranceStatus === i ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{i}</button>
                ))}
              </div>
            </div>

            {/* Pricing widget */}
            <div className="border border-[#DFD2C0] bg-primary/5 rounded-xl p-5 space-y-4">
              <span className="font-label-caps text-[10px] tracking-widest font-bold text-primary block">WHAT'S YOUR EXPECTED PRICE?</span>
              <div className="flex items-center gap-3">
                <span className="text-on-surface-variant/50 font-bold text-sm">₹</span>
                <input
                  type="number"
                  value={form.askingPrice}
                  onChange={e => set("askingPrice", e.target.value)}
                  placeholder="Enter amount in Lakhs"
                  className="flex-1 bg-transparent border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25"
                />
                <span className="text-on-surface-variant/40 text-[10px] font-medium">LAKH</span>
              </div>
              {marketMin && (
                <div className="bg-[#FBF9F5] rounded-lg p-3 space-y-1">
                  <span className="text-[9px] font-label-caps tracking-widest text-primary/60 font-bold">INDICATIVE MARKET RANGE</span>
                  <div className="text-sm font-bold text-primary">₹{marketMin}L – ₹{marketMax}L</div>
                  <p className="text-[9px] text-on-surface-variant/40 font-medium">Final asking price remains your decision.</p>
                </div>
              )}
            </div>

            <p className="text-[9px] text-on-surface-variant/35 font-medium leading-relaxed border-t border-[#E5DACB] pt-4">
              ✓ Your registration details are securely stored and will not be publicly displayed without your approval.
            </p>
          </div>
        );

      // ── STEP 3 ──────────────────────────────────────────────────────────────
      case 3:
        return (
          <div className="space-y-8">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 03</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">VEHICLE CONDITION</h3>
            </div>
            {[
              {
                q: "Has the vehicle ever been involved in a major accident?",
                key: "accidentHistory" as keyof FormData,
                opts: ["No", "Yes", "Not Sure"]
              },
              {
                q: "Do you have service records?",
                key: "serviceHistory" as keyof FormData,
                opts: ["Full Service History", "Partial Service History", "No Service Records"]
              },
              {
                q: "How would you describe the overall condition?",
                key: "condition" as keyof FormData,
                opts: ["Excellent", "Very Good", "Good", "Needs Attention"]
              },
              {
                q: "Does the vehicle have any modifications?",
                key: "modifications" as keyof FormData,
                opts: ["No", "Yes"]
              },
            ].map(item => (
              <div key={item.key} className="space-y-3">
                <p className="text-xs text-on-surface/85 font-semibold">{item.q}</p>
                <div className="flex flex-wrap gap-3">
                  {item.opts.map(o => (
                    <button key={o} onClick={() => set(item.key, o)} className={`px-5 py-2.5 rounded-full border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form[item.key] === o ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{o}</button>
                  ))}
                </div>
              </div>
            ))}
            {form.modifications === "Yes" && (
              <div className="flex flex-col gap-2 animate-fade-in">
                <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">DESCRIBE MODIFICATIONS</span>
                <textarea
                  value={form.modDesc}
                  onChange={e => set("modDesc", e.target.value)}
                  rows={3}
                  placeholder="Describe any modifications to the vehicle..."
                  className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25 resize-none"
                />
              </div>
            )}
          </div>
        );

      // ── STEP 4 ──────────────────────────────────────────────────────────────
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 04</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">SHOW US YOUR CAR</h3>
              <p className="text-xs text-on-surface-variant/55 mt-1 font-medium">Good photos help buyers understand the vehicle and increase genuine enquiries.</p>
            </div>

            {/* Upload Drop Zone */}
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-[#DFD2C0] rounded-xl p-10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/50 transition-all bg-[#FFFFFF]/40 text-center"
            >
              <span className="material-symbols-outlined text-primary text-3xl">add_photo_alternate</span>
              <span className="font-label-caps text-xs tracking-widest text-primary font-bold">CLICK TO UPLOAD PHOTOS</span>
              <span className="text-[10px] text-on-surface-variant/40 font-medium">JPG, PNG, HEIC — Max 10MB each</span>
              <input ref={fileRef} type="file" multiple accept="image/*" className="hidden" onChange={handleFiles} />
            </div>

            <div className="space-y-2">
              <span className="font-label-caps text-[9px] tracking-widest text-on-surface-variant/40 font-bold">REQUIRED SHOTS</span>
              <div className="flex flex-wrap gap-2">
                {["Front", "Rear", "Left Side", "Right Side", "Interior", "Dashboard", "Odometer"].map(shot => (
                  <span key={shot} className="px-3 py-1 border border-white/8 rounded text-[8.5px] font-label-caps font-bold text-on-surface-variant/50 tracking-wider">{shot}</span>
                ))}
              </div>
            </div>

            {photos.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {photos.map((ph, idx) => (
                  <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-[#E5DACB]">
                    <img src={ph} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => removePhoto(idx)} className="text-[#082622] hover:text-red-400 cursor-pointer">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <div className="absolute bottom-1 right-1 bg-[#FAF7F2] text-[7px] font-bold text-primary px-1 rounded">{idx + 1}</div>
                  </div>
                ))}
              </div>
            )}

            <p className="text-[9px] text-on-surface-variant/35 italic font-medium">Use clear photos taken in good natural lighting. Avoid filters or heavy editing.</p>
          </div>
        );

      // ── STEP 5 ──────────────────────────────────────────────────────────────
      case 5:
        return (
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 05</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">YOUR CONTACT DETAILS</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "FULL NAME", key: "sellerName" as keyof FormData, ph: "Enter your full name", type: "text" },
                { label: "MOBILE NUMBER", key: "sellerPhone" as keyof FormData, ph: "+91 98765 43210", type: "tel" },
                { label: "EMAIL ADDRESS", key: "sellerEmail" as keyof FormData, ph: "your@email.com", type: "email" },
                { label: "CITY", key: "sellerCity" as keyof FormData, ph: "e.g. Gurgaon", type: "text" },
              ].map(f => (
                <div key={f.key} className="flex flex-col gap-2">
                  <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary">{f.label}</span>
                  <input type={f.type} value={form[f.key]} onChange={e => set(f.key, e.target.value)} placeholder={f.ph} className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-lg px-4 py-3 text-xs text-on-surface outline-none focus:border-primary placeholder:text-on-surface-variant/25" />
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-primary block">PREFERRED CONTACT METHOD</span>
              <div className="flex gap-3">
                {["Phone", "WhatsApp", "Email"].map(m => (
                  <button key={m} onClick={() => set("contactMethod", m)} className={`flex-1 py-3 rounded-xl border font-label-caps text-[9px] font-bold tracking-widest cursor-pointer transition-all ${form.contactMethod === m ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/60 hover:border-primary/40"}`}>{m}</button>
                ))}
              </div>
            </div>
            <div className="border border-[#DFD2C0] rounded-xl p-4 space-y-1 bg-primary/5">
              <p className="text-[9px] text-primary/80 font-label-caps font-bold tracking-wider">OTP VERIFICATION</p>
              <p className="text-[10px] text-on-surface-variant/60 font-medium">An OTP will be sent to your mobile number to verify your account before submission.</p>
            </div>
            <p className="text-[9px] text-on-surface-variant/35 font-medium leading-relaxed">
              ✓ Your contact details will only be used to manage your listing and respond to buyer enquiries.
            </p>
          </div>
        );

      // ── STEP 6 ──────────────────────────────────────────────────────────────
      case 6:
        return (
          <div className="space-y-6">
            <div>
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-1">STEP 06</span>
              <h3 className="text-xl font-bold text-on-surface font-headline-md">REVIEW YOUR LISTING</h3>
            </div>

            {photos.length > 0 && (
              <div className="aspect-[16/7] rounded-xl overflow-hidden border border-[#E5DACB]">
                <img src={photos[0]} alt="Primary" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="text-on-surface font-headline-md font-bold text-lg">
              {form.year} {form.brand} {form.model} {form.variant}
            </div>
            <div className="text-xs text-on-surface-variant/60 font-medium">{form.kms} KM • {form.fuel} • {form.transmission}</div>

            {[
              {
                label: "VEHICLE DETAILS", editStep: 1 as Step, content: [
                  ["Brand", form.brand], ["Model", form.model], ["Year", form.year],
                  ["Fuel", form.fuel], ["Transmission", form.transmission]
                ]
              },
              {
                label: "CONDITION", editStep: 3 as Step, content: [
                  ["Condition", form.condition], ["Accident History", form.accidentHistory],
                  ["Service History", form.serviceHistory], ["Modifications", form.modifications]
                ]
              },
              {
                label: "SELLER DETAILS", editStep: 5 as Step, content: [
                  ["Name", form.sellerName], ["City", form.sellerCity],
                  ["Contact Method", form.contactMethod]
                ]
              },
            ].map(section => (
              <div key={section.label} className="border border-[#E5DACB] rounded-xl overflow-hidden">
                <div className="flex justify-between items-center px-5 py-3 bg-[#FFFFFF] border-b border-[#E5DACB]">
                  <span className="font-label-caps text-[9px] tracking-widest font-bold text-primary">{section.label}</span>
                  <button onClick={() => setStep(section.editStep)} className="font-label-caps text-[8px] text-on-surface-variant/40 hover:text-primary cursor-pointer tracking-widest font-bold">EDIT</button>
                </div>
                <div className="p-5 grid grid-cols-2 gap-3">
                  {section.content.filter(([, v]) => v).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-[9px] text-on-surface-variant/35 font-medium block">{k}</span>
                      <span className="text-xs text-on-surface font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="border border-[#DFD2C0] rounded-xl p-5 bg-primary/5 space-y-2">
              <span className="font-label-caps text-[9px] tracking-widest font-bold text-primary block">250+ POINT INSPECTION</span>
              <div className="flex items-center gap-2">
                <span className="bg-on-surface-variant/20 text-on-surface-variant/60 px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest">PENDING</span>
                <span className="text-[10px] text-on-surface-variant/60 font-medium">Inspection will be arranged after submission.</span>
              </div>
            </div>
          </div>
        );
    }
  };

  // ─── Submission Success ────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-[#082622]">
        <Navbar />
        <main className="pt-40 pb-24 max-w-lg mx-auto px-6 text-center space-y-8">
          <div className="w-20 h-20 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto text-3xl text-primary">✓</div>
          <div>
            <span className="font-label-caps text-xs tracking-widest font-bold text-primary block mb-3">SUBMISSION RECEIVED</span>
            <h2 className="font-headline-lg text-3xl text-on-surface font-bold leading-tight">YOUR CAR IS ON ITS WAY</h2>
            <p className="text-xs text-on-surface-variant/60 mt-3 font-medium">We've received your vehicle details successfully.</p>
          </div>
          <div className="border border-[#E5DACB] rounded-xl p-5 bg-[#FFFFFF]/60 space-y-2 text-left">
            <span className="font-label-caps text-[9px] tracking-widest text-primary/60 font-bold">LISTING ID</span>
            <div className="text-sm font-bold text-primary font-sans tracking-widest">{listingId}</div>
          </div>
          <div className="border border-[#E5DACB] rounded-xl overflow-hidden text-left">
            {[
              { step: "01 — Details Submitted", status: "COMPLETED", done: true },
              { step: "02 — Inspection", status: "PENDING", done: false },
              { step: "03 — Verification", status: "PENDING", done: false },
              { step: "04 — Listing Goes Live", status: "PENDING", done: false },
            ].map((s, i) => (
              <div key={i} className={`flex justify-between items-center px-5 py-4 border-b border-[#E5DACB] last:border-0 ${s.done ? "bg-primary/5" : ""}`}>
                <span className="text-xs font-semibold text-on-surface">{s.step}</span>
                <span className={`font-label-caps text-[8px] font-bold tracking-widest ${s.done ? "text-primary" : "text-on-surface-variant/30"}`}>{s.status}</span>
              </div>
            ))}
          </div>
          <div className="border border-[#DFD2C0] rounded-xl p-5 bg-primary/5 text-left">
            <span className="font-label-caps text-[9px] tracking-widest font-bold text-primary block mb-2">WHAT HAPPENS NEXT?</span>
            <p className="text-xs text-on-surface-variant/65 leading-relaxed font-medium">Our team will contact you within 24 hours to schedule your vehicle inspection and verify the submitted details.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/" className="flex-1 bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase text-center">
              BACK TO LUXURY CAR INDIA
            </a>
            <button className="flex-1 border border-primary/35 text-primary font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl cursor-pointer uppercase hover:bg-primary/10 transition-all">
              VIEW SELLER DASHBOARD
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ─── Main Page ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background text-[#082622]">
      <Navbar />

      <main className="space-y-0">

        {/* ── HERO ──────────────────────────────────────────────────────────── */}
        <section className="relative min-h-[88vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/30" />
          <div className="relative max-w-container-max mx-auto px-margin-desktop pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <div className="space-y-8">
              <div>
                <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block mb-5 uppercase">LUXURY CAR INDIA</span>
                <h1 className="font-sans text-4xl md:text-5xl lg:text-[52px] font-bold uppercase leading-[1.05] tracking-tight bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] bg-clip-text text-transparent">
                  SELL YOUR<br />LUXURY CAR<br />WITH CONFIDENCE
                </h1>
              </div>
              <p className="text-sm text-on-surface-variant/75 font-medium leading-relaxed max-w-md">
                Get your car in front of verified luxury car buyers — with professional inspection, secure enquiries and zero unnecessary dealer hassle.
              </p>
              <div className="font-label-caps text-[10px] tracking-widest text-primary/70 font-bold">
                OWNER DIRECT • 250+ POINT INSPECTION • VERIFIED BUYERS
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => { scrollToForm(); setStep(1); }}
                  className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                >
                  START SELLING →
                </button>
                <a href="#how-it-works" className="border border-primary/40 text-primary font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-5 rounded-full hover:bg-primary/10 hover:border-primary transition-all cursor-pointer uppercase">
                  HOW IT WORKS
                </a>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-label-caps font-bold tracking-widest text-primary/60">
                <span className="text-primary">✓</span> TRUSTED BY LUXURY CAR OWNERS ACROSS INDIA
              </div>
            </div>
          </div>
        </section>

        {/* ── VALUE PROPS ───────────────────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#E5DACB]">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "visibility", title: "BETTER EXPOSURE", desc: "Reach serious buyers looking specifically for premium and luxury vehicles." },
                { icon: "fact_check", title: "VERIFIED LISTING", desc: "Your vehicle can be professionally inspected and verified before being published." },
                { icon: "person", title: "OWNER DIRECT", desc: "Connect directly with interested buyers without unnecessary dealer layers." },
                { icon: "lock", title: "SECURE PROCESS", desc: "Luxury Car India manages enquiries and helps coordinate the selling process." },
              ].map(v => (
                <div key={v.title} className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-7 space-y-4 hover:border-primary/25 transition-all duration-300">
                  <span className="material-symbols-outlined text-primary text-xl">{v.icon}</span>
                  <h4 className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">{v.title}</h4>
                  <p className="text-[11px] text-on-surface-variant/60 font-medium leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
        <section id="how-it-works" className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
          <div className="max-w-container-max mx-auto px-margin-desktop space-y-16">
            <div className="text-center space-y-3">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">THE PROCESS</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">SELL YOUR CAR IN 4 SIMPLE STEPS</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {[
                { n: "01", title: "TELL US ABOUT YOUR CAR", desc: "Enter basic vehicle information and upload your car details." },
                { n: "02", title: "VEHICLE INSPECTION", desc: "Schedule a convenient inspection with our professional team." },
                { n: "03", title: "GET VERIFIED", desc: "Our team performs a 250+ point inspection and verifies important vehicle information." },
                { n: "04", title: "CONNECT WITH BUYERS", desc: "Your approved listing goes live and genuine buyer enquiries come through Luxury Car India." },
              ].map((s, i) => (
                <div key={s.n} className="relative space-y-4 text-center md:text-left">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center mx-auto md:mx-0">
                    <span className="font-label-caps text-[10px] font-bold tracking-widest text-primary">{s.n}</span>
                  </div>
                  {i < 3 && <div className="hidden md:block absolute top-6 left-[calc(50%+24px)] w-[calc(100%-48px)] h-px bg-primary/10" />}
                  <h4 className="font-label-caps text-[10px] tracking-[0.18em] font-bold text-on-surface">{s.title}</h4>
                  <p className="text-[11px] text-on-surface-variant/60 font-medium leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button onClick={() => { scrollToForm(); setStep(1); }} className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-4 rounded-full hover:scale-[1.02] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.15)]">
                START YOUR LISTING →
              </button>
            </div>
          </div>
        </section>

        {/* ── MULTI-STEP FORM ───────────────────────────────────────────────── */}
        <section ref={formRef} className="py-section-gap border-t border-[#E5DACB]" id="sell-form">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* Left heading */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
                <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">START LISTING</span>
                <h2 className="font-headline-lg text-3xl text-on-surface font-bold leading-tight">LET'S GET YOUR CAR LISTED</h2>
                <p className="text-xs text-on-surface-variant/60 leading-relaxed font-medium">Tell us a few details about your vehicle to get started. Our concierge team will guide you from there.</p>
                <div className="space-y-4 pt-4 border-t border-[#E5DACB]">
                  {["Professional 250+ point inspection", "Reach verified luxury buyers", "Secure enquiry management", "Owner remains in full control"].map(b => (
                    <div key={b} className="flex items-center gap-2.5 text-[10px] font-medium text-on-surface-variant/70">
                      <span className="text-primary font-bold text-xs">✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right form panel */}
              <div className="lg:col-span-8 bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-8 shadow-2xl">
                <ProgressBar />
                {renderStep()}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E5DACB]">
                  {step > 1 ? (
                    <button onClick={prevStep} className="font-label-caps text-[10px] tracking-widest text-on-surface-variant/50 hover:text-primary cursor-pointer uppercase font-bold">
                      ← BACK
                    </button>
                  ) : <div />}

                  {step < 6 ? (
                    <button onClick={nextStep} className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-8 py-3.5 rounded-xl hover:scale-[1.02] transition-transform cursor-pointer uppercase shadow-[0_2px_10px_rgba(212,175,55,0.2)]">
                      CONTINUE →
                    </button>
                  ) : (
                    <button
                      onClick={() => setSubmitted(true)}
                      className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-10 py-4 rounded-xl hover:scale-[1.02] transition-transform cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
                    >
                      SUBMIT YOUR CAR →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── INSPECTION TRUST ──────────────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
          <div className="max-w-container-max mx-auto px-margin-desktop space-y-12 text-center">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">INSPECTION</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">YOUR CAR DESERVES TO BE PROPERLY REPRESENTED</h2>
              <p className="text-xs text-on-surface-variant/60 font-medium leading-relaxed">Every eligible vehicle can go through our 250+ point inspection process before being presented to buyers.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {["Exterior", "Interior", "Engine", "Transmission", "Suspension", "Brakes", "Tyres", "Electrical"].map(cat => (
                <div key={cat} className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-xl py-5 px-3 hover:border-primary/25 transition-all text-center space-y-2">
                  <span className="material-symbols-outlined text-primary text-base">verified</span>
                  <span className="font-label-caps text-[8px] tracking-widest font-bold text-on-surface block">{cat.toUpperCase()}</span>
                </div>
              ))}
            </div>
            <a href="/cars/car-1/report" className="inline-block font-label-caps text-[10px] tracking-widest text-primary hover:underline font-bold cursor-pointer uppercase">
              LEARN ABOUT OUR INSPECTION →
            </a>
          </div>
        </section>

        {/* ── WHY SELL WITH US ──────────────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#E5DACB]">
          <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
            <div className="space-y-3">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">ADVANTAGES</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">WHY SELL WITH US?</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "people", title: "VERIFIED BUYERS", desc: "Reach buyers actively searching for premium vehicles." },
                { icon: "auto_stories", title: "PREMIUM PRESENTATION", desc: "Your vehicle is presented through a professional luxury marketplace." },
                { icon: "transparent", title: "TRANSPARENT PROCESS", desc: "Clear communication throughout the entire selling journey." },
                { icon: "fact_check", title: "INSPECTION SUPPORT", desc: "Optional professional inspection helps establish buyer confidence." },
                { icon: "admin_panel_settings", title: "OWNER CONTROL", desc: "You remain in full control of your asking price and selling decision." },
                { icon: "lock", title: "SECURE ENQUIRIES", desc: "Buyer communication is managed through our secure platform." },
              ].map(b => (
                <div key={b.title} className="flex gap-5 p-6 bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-xl hover:border-[#DFD2C0] transition-all duration-300">
                  <span className="material-symbols-outlined text-primary shrink-0 text-lg mt-0.5">{b.icon}</span>
                  <div className="space-y-2">
                    <h4 className="font-label-caps text-[10px] tracking-[0.15em] font-bold text-on-surface">{b.title}</h4>
                    <p className="text-[11px] text-on-surface-variant/55 font-medium leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SELLER DASHBOARD PREVIEW ──────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#E5DACB] bg-[#FFFFFF]/30">
          <div className="max-w-container-max mx-auto px-margin-desktop space-y-12">
            <div className="text-center space-y-3">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">SELLER DASHBOARD</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">MANAGE YOUR SALE IN ONE PLACE</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
              {[
                { label: "Listing Status", val: "Under Inspection", icon: "visibility" },
                { label: "Views", val: "128", icon: "bar_chart" },
                { label: "Buyer Enquiries", val: "7", icon: "forum" },
                { label: "Offers", val: "2", icon: "local_offer" },
                { label: "Inspection", val: "Scheduled", icon: "fact_check" },
                { label: "Performance", val: "↑ 18%", icon: "trending_up" },
              ].map(d => (
                <div key={d.label} className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-xl p-5 text-center space-y-3 hover:border-[#DFD2C0] transition-all">
                  <span className="material-symbols-outlined text-primary text-lg">{d.icon}</span>
                  <div className="text-lg font-bold text-on-surface">{d.val}</div>
                  <span className="font-label-caps text-[8px] tracking-widest text-on-surface-variant/40 font-bold block">{d.label.toUpperCase()}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button className="border border-primary/35 text-primary font-label-caps text-xs font-bold tracking-widest px-8 py-3.5 rounded-full hover:bg-primary/10 transition-all cursor-pointer uppercase">
                SELLER LOGIN →
              </button>
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#E5DACB]">
          <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">FAQ</span>
              <h2 className="font-headline-lg text-2xl text-on-surface font-bold leading-snug">COMMON SELLER QUESTIONS</h2>
              <p className="text-xs text-on-surface-variant/55 font-medium leading-relaxed">Everything you need to know before listing your luxury car.</p>
            </div>
            <div className="lg:col-span-8">
              {FAQS.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ─────────────────────────────────────────────────────── */}
        <section className="py-section-gap border-t border-[#DFD2C0] bg-[#FFFFFF]">
          <div className="max-w-container-max mx-auto px-margin-desktop text-center space-y-8">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">READY TO BEGIN?</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">READY TO SELL YOUR CAR?</h2>
            <p className="text-xs text-on-surface-variant/60 font-medium">Put your luxury car in front of serious buyers.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
              <button
                onClick={() => { scrollToForm(); setStep(1); }}
                className="bg-primary text-[#082622] font-label-caps text-xs font-bold tracking-[0.18em] px-12 py-5 rounded-full hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
              >
                START SELLING →
              </button>
            </div>
            <p className="text-[10px] text-on-surface-variant/35 font-medium">Have questions? <a href="mailto:contact@luxurycarindia.com" className="text-primary/60 hover:text-primary transition-colors">Talk to our team.</a></p>
          </div>
        </section>

      </main>

      {/* Mobile sticky CONTINUE */}
      <div className="fixed bottom-0 left-0 w-full bg-[#FBF9F5]/95 border-t border-[#DFD2C0] backdrop-blur-md py-3 px-5 z-30 flex items-center justify-between gap-4 lg:hidden shadow-lg">
        <div>
          <span className="font-label-caps text-[8px] tracking-widest text-primary/60 font-bold block">STEP {step} OF 6</span>
          <span className="text-[10px] font-bold text-on-surface">{STEPS[step - 1]}</span>
        </div>
        <button
          onClick={step < 6 ? nextStep : () => setSubmitted(true)}
          className="bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest px-6 py-2.5 rounded-lg cursor-pointer uppercase"
        >
          {step < 6 ? "CONTINUE →" : "SUBMIT →"}
        </button>
      </div>

      <Footer />
    </div>
  );
}
