"use client";

import React, { useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Car {
  id: string;
  brand: string;
  name: string;
  variant: string;
  year: number;
  kms: string;
  price: string;
  imageUrl: string;
  location: string;
}

const CARS_DATABASE: Car[] = [
  {
    id: "car-1",
    brand: "BMW",
    name: "BMW X5 xDrive40i",
    variant: "M Sport Package",
    year: 2023,
    kms: "18,400 KM",
    price: "₹78.50 Lakh",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    location: "Gurgaon, Haryana"
  },
  {
    id: "car-2",
    brand: "Porsche",
    name: "Porsche 911 Carrera S",
    variant: "PDK Coupe",
    year: 2022,
    kms: "5,400 KM",
    price: "₹1.65 Crore",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    location: "Mumbai, Maharashtra"
  },
  {
    id: "car-3",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz E-Class E350d",
    variant: "Elite Expression",
    year: 2021,
    kms: "24,000 KM",
    price: "₹68.00 Lakh",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    location: "Bangalore, Karnataka"
  },
  {
    id: "car-4",
    brand: "Audi",
    name: "Audi Q7 55 TFSI",
    variant: "Technology Pack",
    year: 2022,
    kms: "12,500 KM",
    price: "₹74.00 Lakh",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    location: "Delhi NCR"
  },
  {
    id: "car-5",
    brand: "Land Rover",
    name: "Land Rover Defender 110",
    variant: "HSE Luxury",
    year: 2023,
    kms: "8,900 KM",
    price: "₹1.25 Crore",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
    location: "Hyderabad, Telangana"
  },
  {
    id: "car-6",
    brand: "Volvo",
    name: "Volvo XC90 B6",
    variant: "Inscription",
    year: 2022,
    kms: "19,200 KM",
    price: "₹82.00 Lakh",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    location: "Chennai, Tamil Nadu"
  }
];

export default function InspectionReport({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const car = CARS_DATABASE.find(c => c.id === id) || CARS_DATABASE[0];

  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("overview");

  // Collapsible accordion categories
  const [accordions, setAccordions] = useState({
    exterior: true,
    interior: false,
    engine: false,
    transmission: false,
    suspension: false,
    brakes: false,
    tyres: false,
    electrical: false
  });

  const toggleAccordion = (cat: keyof typeof accordions) => {
    setAccordions(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reportPhotos = [
    car.imageUrl,
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80", // Exterior Rear
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80", // Interior
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80", // Tyres
    "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80", // Dashboard
    "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80"  // Engine Bay
  ];

  return (
    <div className="min-h-screen bg-background text-[#082622] relative">
      <Navbar />

      <main className="pt-32 pb-24 max-w-container-max mx-auto px-margin-desktop">
        
        {/* Header Block */}
        <div className="border-b border-[#E5DACB] pb-8 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block mb-3 uppercase">
              LUXURY CAR INDIA CERTIFICATION
            </span>
            <h1 className="font-sans text-3xl md:text-5xl lg:text-[40px] font-bold tracking-[0.03em] uppercase bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] bg-clip-text text-transparent">
              250+ POINT INSPECTION REPORT
            </h1>
            <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-on-surface-variant/60 font-semibold uppercase mt-3 tracking-wide">
              <span>VEHICLE: <strong className="text-on-surface">{car.name} ({car.year})</strong></span>
              <span>•</span>
              <span>REPORT ID: <strong className="text-on-surface">LCI-{car.brand.substring(0,3).toUpperCase()}-{car.year}-0819</strong></span>
              <span>•</span>
              <span>DATE: <strong className="text-on-surface">19 August 2026</strong></span>
            </div>
          </div>
          <div className="bg-primary text-[#082622] font-label-caps text-[9px] font-bold tracking-[0.18em] px-5 py-2.5 rounded shadow whitespace-nowrap self-start md:self-end">
            ✓ VERIFIED INSPECTION
          </div>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Sticky Navigation Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 border border-[#E5DACB] bg-[#FFFFFF]/50 rounded-xl p-5 select-none font-label-caps text-[10px] font-bold tracking-widest text-on-surface-variant/60">
            <span className="block text-[9px] text-primary/45 tracking-[0.2em] mb-4 uppercase">REPORT INDEX</span>
            <div className="flex flex-col gap-3.5">
              {[
                { label: "Overview", id: "overview" },
                { label: "Exterior Check", id: "exterior-checks" },
                { label: "Interior Check", id: "interior-checks" },
                { label: "Engine & Mechanical", id: "engine-checks" },
                { label: "Transmission", id: "transmission-checks" },
                { label: "Suspension", id: "suspension-checks" },
                { label: "Brakes", id: "brakes-checks" },
                { label: "Tyres & Wheels", id: "tyres-checks" },
                { label: "Electricals", id: "electrical-checks" },
                { label: "Computer Diagnostics", id: "diagnostics" },
                { label: "Road Test", id: "road-test" },
                { label: "Documents Verification", id: "documents" },
                { label: "Inspection Photos", id: "photos" }
              ].map(sec => (
                <button
                  key={sec.id}
                  onClick={() => handleScrollToSection(sec.id)}
                  className={`text-left hover:text-primary transition-colors cursor-pointer uppercase ${
                    activeSection === sec.id ? "text-primary border-l-2 border-primary pl-2.5" : "pl-2"
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </aside>

          {/* RIGHT: Detailed Content Panel */}
          <div className="col-span-12 lg:col-span-9 space-y-12">
            
            {/* Section 1: Health Summary overview */}
            <div id="overview" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#FFFFFF] border border-[#DFD2C0] rounded-2xl p-8 shadow-2xl relative">
              <div className="md:col-span-4 flex flex-col items-center text-center">
                <div className="relative w-36 h-36 rounded-full border-4 border-[#E5DACB] flex items-center justify-center flex-col select-none">
                  <div className="absolute inset-0 rounded-full border-4 border-t-primary border-r-primary border-l-primary animate-pulse opacity-45"></div>
                  <span className="text-4xl font-light text-primary tracking-tighter">92 <span className="text-sm text-on-surface-variant/40">/100</span></span>
                  <span className="text-[7.5px] font-label-caps tracking-[0.18em] text-primary/70 font-bold mt-1">EXCELLENT</span>
                </div>
              </div>

              <div className="md:col-span-8 space-y-4">
                <span className="bg-primary text-black px-3 py-1 rounded font-label-caps text-[8px] font-bold tracking-widest uppercase">PASS</span>
                <h3 className="font-headline-md text-2xl text-on-surface font-bold">92% OVERALL VEHICLE HEALTH</h3>
                <p className="text-xs text-on-surface-variant/65 leading-relaxed font-medium">
                  This luxury vehicle has completed our signature 250+ Point health audit. Performance metrics match our top-tier certified benchmarks.
                </p>
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest select-none">
                  INSPECTION COMPLETED BY LUXURY CAR INDIA LABS
                </div>
              </div>
            </div>

            {/* Category Progress Bars */}
            <section className="bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-2xl p-8">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary mb-8 uppercase">
                CATEGORY GRADES
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 font-label-caps text-[9px] font-bold tracking-widest text-on-surface">
                {[
                  { cat: "Exterior", val: 95, state: "Excellent" },
                  { cat: "Interior", val: 94, state: "Excellent" },
                  { cat: "Engine & Mechanical", val: 93, state: "Excellent" },
                  { cat: "Transmission", val: 96, state: "Excellent" },
                  { cat: "Suspension & Steering", val: 89, state: "Good" },
                  { cat: "Brakes", val: 94, state: "Excellent" },
                  { cat: "Tyres & Wheels", val: 91, state: "Excellent" },
                  { cat: "Electrical & Electronics", val: 97, state: "Excellent" }
                ].map(item => (
                  <div key={item.cat} className="space-y-1.5">
                    <div className="flex justify-between">
                      <span>{item.cat.toUpperCase()}</span>
                      <span className="text-primary">{item.val}% • {item.state.toUpperCase()}</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#FAF7F2] rounded overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${item.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Category Collapsible Accordions (250 Checkpoints Detail) */}
            <section className="space-y-4">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                DETAILED INSPECTION CHECKPOINTS
              </h3>

              {/* EXTERIOR CHECKPOINTS */}
              <div id="exterior-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("exterior")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>1. EXTERIOR CHECKPOINTS (95%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.exterior ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.exterior && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Paint Condition", status: "PASS" },
                      { item: "Panel Alignment", status: "PASS" },
                      { item: "Front Bumper", status: "PASS" },
                      { item: "Rear Bumper", status: "PASS" },
                      { item: "Bonnet Lid", status: "PASS" },
                      { item: "Roof Panel", status: "PASS" },
                      { item: "Windshield Glass", status: "PASS" },
                      { item: "Doors & Side Panels", status: "PASS" },
                      { item: "Headlights Cluster", status: "PASS" },
                      { item: "Tail Lights Cluster", status: "PASS" },
                      { item: "Windshield Wipers", status: "PASS" },
                      { item: "Side Mirrors Glass", status: "PASS" },
                      { item: "Door Handles Lock", status: "PASS" },
                      { item: "Undercarriage Structure", status: "PASS" },
                      { item: "Signs of Repainting", status: "PASS" },
                      { item: "Rust / Corrosion Check", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* INTERIOR CHECKPOINTS */}
              <div id="interior-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("interior")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>2. INTERIOR CHECKPOINTS (94%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.interior ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.interior && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Dashboard Controls", status: "PASS" },
                      { item: "Leather Seats Condition", status: "PASS" },
                      { item: "Steering Wheel Trim", status: "PASS" },
                      { item: "Gear Selector Lever", status: "PASS" },
                      { item: "Infotainment Touch Screen", status: "PASS" },
                      { item: "Climate Control AC", status: "PASS" },
                      { item: "Power Windows Motors", status: "PASS" },
                      { item: "Central Lock Solenoid", status: "PASS" },
                      { item: "Power Seat Adjustment", status: "PASS" },
                      { item: "Ambient LED Lighting", status: "PASS" },
                      { item: "Sound System Output", status: "PASS" },
                      { item: "Roof Lining / Headliner", status: "PASS" },
                      { item: "Carpets & Floor Mats", status: "PASS" },
                      { item: "Sunroof Operation", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* ENGINE CHECKPOINTS */}
              <div id="engine-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("engine")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>3. ENGINE & MECHANICAL CHECKPOINTS (93%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.engine ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.engine && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Engine Idle Start", status: "PASS" },
                      { item: "Piston Valve Noise", status: "PASS" },
                      { item: "Engine Oil Level/Visc", status: "PASS" },
                      { item: "Radiator Coolant State", status: "PASS" },
                      { item: "Battery Voltage Output", status: "PASS" },
                      { item: "Belt Drive Tensioner", status: "PASS" },
                      { item: "Hoses Leakage Test", status: "PASS" },
                      { item: "Engine Gaskets Seal", status: "PASS" },
                      { item: "Exhaust Emission Gas", status: "PASS" },
                      { item: "Cooling Fan Thermostat", status: "PASS" },
                      { item: "Fuel Line Rail Inspect", status: "PASS" },
                      { item: "ECU Diagnostics Scan", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TRANSMISSION CHECKPOINTS */}
              <div id="transmission-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("transmission")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>4. TRANSMISSION CHECKPOINTS (96%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.transmission ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.transmission && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Torque Converter Engagement", status: "PASS" },
                      { item: "Gear Shifting Smoothness", status: "PASS" },
                      { item: "Gearbox Noise Test", status: "PASS" },
                      { item: "Clutch Solenoids Valve", status: "PASS" },
                      { item: "Reverse Gear Actuator", status: "PASS" },
                      { item: "Gear Fluid Leaks", status: "PASS" },
                      { item: "Transmission Diagnostics", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SUSPENSION CHECKPOINTS */}
              <div id="suspension-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("suspension")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>5. SUSPENSION & STEERING CHECKPOINTS (89%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.suspension ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.suspension && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Shock Absorber Struts", status: "PASS" },
                      { item: "Air Suspension Leak", status: "PASS" },
                      { item: "Control Arm Bushes", status: "PASS" },
                      { item: "Ball Joints Play", status: "PASS" },
                      { item: "Anti-Roll Sway Bar", status: "PASS" },
                      { item: "Steering Rack Response", status: "PASS" },
                      { item: "Power Steering Pump", status: "PASS" },
                      { item: "Suspension Link Noise", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* BRAKES CHECKPOINTS */}
              <div id="brakes-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("brakes")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>6. BRAKES CHECKPOINTS (94%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.brakes ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.brakes && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "Front Brake Pads", status: "ATTENTION" },
                      { item: "Rear Brake Pads", status: "PASS" },
                      { item: "Brake Disc Rotor Surface", status: "PASS" },
                      { item: "Brake Fluid Level", status: "PASS" },
                      { item: "Electronic Handbrake", status: "PASS" },
                      { item: "ABS Modulator Scan", status: "PASS" },
                      { item: "Braking Caliper Response", status: "PASS" },
                      { item: "Brake Line Piping Leak", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className={`font-bold text-[8.5px] tracking-widest ${chk.status === "ATTENTION" ? "text-amber-500 animate-pulse" : "text-green-500"}`}>{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TYRES CHECKPOINTS */}
              <div id="tyres-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("tyres")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>7. TYRES & WHEELS CHECKPOINTS (91%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.tyres ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.tyres && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] space-y-4 text-xs font-bold font-label-caps select-none">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                      <div className="bg-[#FBF9F5] p-3 rounded border border-[#E5DACB]">
                        <span className="text-[8px] text-on-surface-variant/40 block mb-1">FRONT LEFT</span>
                        <span className="text-primary font-price-display">85% LIFE</span>
                      </div>
                      <div className="bg-[#FBF9F5] p-3 rounded border border-[#E5DACB]">
                        <span className="text-[8px] text-on-surface-variant/40 block mb-1">FRONT RIGHT</span>
                        <span className="text-primary font-price-display">85% LIFE</span>
                      </div>
                      <div className="bg-[#FBF9F5] p-3 rounded border border-[#E5DACB]">
                        <span className="text-[8px] text-on-surface-variant/40 block mb-1">REAR LEFT</span>
                        <span className="text-primary font-price-display">90% LIFE</span>
                      </div>
                      <div className="bg-[#FBF9F5] p-3 rounded border border-[#E5DACB]">
                        <span className="text-[8px] text-on-surface-variant/40 block mb-1">REAR RIGHT</span>
                        <span className="text-primary font-price-display">90% LIFE</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-[10px] text-on-surface/85">
                      {[
                        { item: "Tyre Rubber Hardness", status: "PASS" },
                        { item: "Alloy Wheel Rims Bend", status: "PASS" },
                        { item: "Spare Alloy & Tyre", status: "PASS" }
                      ].map(chk => (
                        <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                          <span className="truncate pr-2">{chk.item}</span>
                          <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ELECTRICALS CHECKPOINTS */}
              <div id="electrical-checks" className="border border-[#E5DACB] rounded-xl overflow-hidden bg-[#FFFFFF]">
                <button
                  onClick={() => toggleAccordion("electrical")}
                  className="w-full p-5 flex justify-between items-center text-left font-label-caps text-xs font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>8. ELECTRICALS CHECKPOINTS (97%)</span>
                  <span className="material-symbols-outlined text-sm">{accordions.electrical ? "expand_less" : "expand_more"}</span>
                </button>
                {accordions.electrical && (
                  <div className="p-5 pt-0 border-t border-[#E5DACB] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-[10px] font-bold text-on-surface/85 font-label-caps select-none">
                    {[
                      { item: "ECU System Scan", status: "PASS" },
                      { item: "Odometer Cable Seal", status: "PASS" },
                      { item: "Park Distance Sensors", status: "PASS" },
                      { item: "360 Surround Cameras", status: "PASS" },
                      { item: "HUD Projector Output", status: "PASS" },
                      { item: "Adaptive Cruise Radar", status: "PASS" },
                      { item: "Dynamic LED matrix Beam", status: "PASS" }
                    ].map(chk => (
                      <div key={chk.item} className="flex justify-between items-center bg-[#FBF9F5] p-2.5 rounded border border-[#E5DACB]">
                        <span className="truncate pr-2">{chk.item}</span>
                        <span className="text-green-500 font-bold text-[8.5px] tracking-widest">{chk.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Section 2: Inspection Findings */}
            <section id="diagnostics" className="bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-2xl p-8 space-y-6">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                INSPECTION FINDINGS LOG
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-medium">
                
                {/* Passed */}
                <div className="bg-[#FAF7F2] p-5 rounded-xl border border-green-500/10 space-y-2">
                  <span className="text-green-500 font-bold text-[10px] font-label-caps tracking-widest block">✓ PASSED</span>
                  <p className="text-on-surface-variant/75 text-[11px] leading-relaxed">
                    238 of 250 checkpoints successfully certified under manufacturer tolerances.
                  </p>
                </div>

                {/* Attention */}
                <div className="bg-[#FAF7F2] p-5 rounded-xl border border-amber-500/15 space-y-2.5">
                  <span className="text-amber-500 font-bold text-[10px] font-label-caps tracking-widest block">⚠ ATTENTION REQUIRED</span>
                  <ul className="space-y-1.5 text-on-surface text-[10.5px]">
                    <li>• Front brake pads - ~65% life remaining</li>
                    <li>• Rear tyres tread - ~70% life remaining</li>
                  </ul>
                </div>

                {/* Failed */}
                <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E5DACB] space-y-2">
                  <span className="text-on-surface-variant/40 font-bold text-[10px] font-label-caps tracking-widest block">✕ FAILED</span>
                  <p className="text-on-surface-variant/75 text-[11px] leading-relaxed">
                    No critical engine, structural, or chassis faults detected.
                  </p>
                </div>

              </div>
            </section>

            {/* Observations & Recommendations */}
            <section className="bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-2xl p-8 space-y-6">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                OBSERVATIONS & RECOMMENDATIONS
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold">
                <div className="p-6 bg-white/[0.01] border border-[#E5DACB] rounded-xl space-y-3">
                  <span className="text-primary font-bold text-[10px] font-label-caps tracking-wider block">1. BRAKE PADS DEGRADATION</span>
                  <p className="text-on-surface-variant/70 text-[11px] leading-relaxed font-medium">
                    Front brake pad thickness tested at 6.2mm (~65% life). Caliper slide pins are clean.
                  </p>
                  <div className="text-[10px] border-t border-[#E5DACB] pt-3">
                    <span className="text-primary block font-bold">RECOMMENDATION:</span>
                    <span className="text-on-surface-variant/80 font-medium mt-1 block">Monitor wear limits during next regular service (around 25,000 KM).</span>
                  </div>
                </div>

                <div className="p-6 bg-white/[0.01] border border-[#E5DACB] rounded-xl space-y-3">
                  <span className="text-primary font-bold text-[10px] font-label-caps tracking-wider block">2. TYRES WEAR DEPTH</span>
                  <p className="text-on-surface-variant/70 text-[11px] leading-relaxed font-medium">
                    Rear tyre tread depth average measured at 5.5mm (~70% life). Alloy rims have no radial runout.
                  </p>
                  <div className="text-[10px] border-t border-[#E5DACB] pt-3">
                    <span className="text-primary block font-bold">RECOMMENDATION:</span>
                    <span className="text-on-surface-variant/80 font-medium mt-1 block">Tire rotation advised at next service interval. Monitor pressure bounds.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Computer Diagnostic Scan */}
            <section className="border border-[#E5DACB] bg-[#FFFFFF]/50 rounded-2xl p-8 space-y-6 select-none">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5DACB]">
                <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                  COMPUTER DIAGNOSTICS
                </h3>
                <span className="material-symbols-outlined text-primary text-xl">query_stats</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 font-label-caps text-[9px] font-bold tracking-widest text-on-surface">
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">DIAGNOSTIC SCAN</span>
                  <span className="text-green-500">PASSED</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">WARNING LIGHTS</span>
                  <span className="text-on-surface">NONE</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">CRITICAL FAULTS</span>
                  <span className="text-on-surface">NONE</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">ENGINE OBD DIAGS</span>
                  <span className="text-green-500">PASSED</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">TRANSMISSION SCAN</span>
                  <span className="text-green-500">PASSED</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">ABS SENSOR LOGS</span>
                  <span className="text-green-500">PASSED</span>
                </div>
              </div>
            </section>

            {/* Road Test Section */}
            <section id="road-test" className="bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-2xl p-8 space-y-6">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                ROAD TEST METRICS
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-label-caps text-[9px] font-bold tracking-widest text-on-surface select-none">
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">ROAD TEST STATUS</span>
                  <span className="text-green-500">COMPLETED ✓</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">ROAD TEST DISTANCE</span>
                  <span className="text-primary font-sans text-xs">18 KM</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">ACCELERATION RUN</span>
                  <span className="text-on-surface">EXCELLENT</span>
                </div>
                <div className="space-y-1">
                  <span className="text-on-surface-variant/40 block">AC COOLING LOG</span>
                  <span className="text-on-surface">EXCELLENT</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E5DACB] text-[9.5px] font-bold text-on-surface-variant/85 select-none">
                <span>Gear Shifting: Excellent</span>
                <span>Braking Response: Excellent</span>
                <span>Steering Alignment: Excellent</span>
                <span>Suspension Level: Good</span>
              </div>
            </section>

            {/* Document Verification & Identity */}
            <section id="documents" className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Document verification checklist */}
              <div className="md:col-span-7 border border-[#E5DACB] bg-[#FFFFFF]/50 rounded-2xl p-8 space-y-6">
                <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                  DOCUMENT VERIFICATION
                </h3>
                <div className="grid grid-cols-2 gap-4 font-label-caps text-[9px] font-bold tracking-widest text-on-surface select-none">
                  {[
                    "RC Registration", "Insurance Policies", "VIN Compliance",
                    "Chassis Number Match", "Engine Number Match", "Ownership Title Clear"
                  ].map(doc => (
                    <div key={doc} className="flex items-center gap-2">
                      <span className="text-primary text-xs">✓</span>
                      <span>{doc.toUpperCase()} : VERIFIED</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vehicle Masked Info */}
              <div className="md:col-span-5 border border-[#E5DACB] bg-[#FFFFFF]/50 rounded-2xl p-8 space-y-6">
                <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                  VEHICLE IDENTITY
                </h3>
                <div className="space-y-4 text-xs font-semibold">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant/40">VIN</span>
                    <span className="text-on-surface tracking-widest font-sans font-bold">••••••••••••4821</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant/40">Registration</span>
                    <span className="text-on-surface tracking-widest font-sans font-bold">HR •• XX ••••</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant/40">Engine Number</span>
                    <span className="text-primary font-bold">Verified</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant/40">Chassis Number</span>
                    <span className="text-primary font-bold">Verified</span>
                  </div>
                </div>
              </div>

            </section>

            {/* Inspection Photos Grid */}
            <section id="photos" className="bg-[#FFFFFF]/50 border border-[#E5DACB] rounded-2xl p-8 space-y-6">
              <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-primary uppercase">
                INSPECTION PHOTOS
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {reportPhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActivePhoto(photo)}
                    className="relative aspect-[16/10] bg-[#FAF7F2] border border-[#E5DACB] hover:border-primary/45 rounded-xl overflow-hidden cursor-pointer group transition-all duration-300 shadow-md"
                  >
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url('${photo}')` }}
                    />
                    <div className="absolute bottom-2.5 left-2.5 bg-[#FAF7F2] backdrop-blur-sm px-2 py-0.5 rounded text-[8px] font-bold tracking-wider text-primary">
                      {idx === 0 ? "FRONT" : idx === 1 ? "REAR" : idx === 2 ? "INTERIOR" : idx === 3 ? "TYRES" : idx === 4 ? "DASHBOARD" : "ENGINE"}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Final Verdict Certification Seal */}
            <section className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-2xl p-8 lg:p-12 shadow-2xl relative overflow-hidden text-center flex flex-col items-center gap-6">
              <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary uppercase">
                INSPECTION VERDICT
              </span>
              <div className="text-4xl font-light text-primary tracking-tighter">92 <span className="text-lg text-on-surface-variant/40">/ 100</span></div>
              <h4 className="font-headline-md text-xl text-on-surface font-bold">EXCELLENT CONDITION CERTIFIED</h4>
              <p className="text-xs text-on-surface-variant/70 leading-relaxed max-w-lg">
                This vehicle has successfully completed the Luxury Car India 250+ Point Inspection. No critical safety, engine, structural or document issues were identified during this certification scan.
              </p>

              {/* Digital certification seal */}
              <div className="border border-primary/25 bg-white/[0.01] p-6 rounded-xl mt-4 max-w-sm w-full space-y-3 select-none">
                <span className="text-[10px] font-label-caps font-bold tracking-[0.2em] text-primary block">250+ POINT VERIFIED VEHICLE</span>
                <div className="text-[9px] text-on-surface-variant/60 font-semibold space-y-1">
                  <div>ID: LCI-{car.brand.substring(0,3).toUpperCase()}-{car.year}-0819</div>
                  <div>INSPECTED: 19 August 2026</div>
                </div>
              </div>

              <button
                onClick={() => alert("Generating certification PDF download...")}
                className="bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest px-8 py-3.5 rounded-xl hover:scale-105 transition-transform cursor-pointer uppercase shadow-[0_2px_12px_rgba(212,175,55,0.25)]"
              >
                DOWNLOAD INSPECTION REPORT
              </button>
            </section>

            {/* Buyer CTA Bottom Panel */}
            <section className="border border-[#E5DACB] bg-[#FFFFFF]/50 rounded-2xl p-8 text-center space-y-6">
              <span className="font-label-caps text-xs tracking-widest font-bold text-primary block">CONFIDENT ABOUT THE CAR?</span>
              <h3 className="font-headline-lg text-2xl text-on-surface leading-tight uppercase font-bold">
                EXPERIENCE THE CAR IN PERSON
              </h3>
              <p className="text-xs text-on-surface-variant/65 max-w-md mx-auto leading-relaxed font-medium">
                Book a private home test-drive viewing, submit a purchase offer directly to the seller, or speak with our concierge team.
              </p>

              <div className="flex flex-wrap gap-4 justify-center pt-4 select-none">
                <button
                  onClick={() => alert("Test drive booking console redirected from report...")}
                  className="bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest px-8 py-3 rounded-full hover:scale-105 transition-transform cursor-pointer uppercase font-bold shadow-[0_2px_8px_rgba(212,175,55,0.2)]"
                >
                  BOOK TEST DRIVE
                </button>
                <button
                  onClick={() => alert("Offer console redirected from report...")}
                  className="bg-[#FAF7F2] border border-primary/45 text-primary font-label-caps text-[10px] font-bold tracking-widest px-8 py-3 rounded-full hover:bg-primary/10 transition-all cursor-pointer uppercase font-bold"
                >
                  MAKE AN OFFER
                </button>
                <button
                  onClick={() => alert("Connecting platform helpline call...")}
                  className="text-on-surface-variant/50 hover:text-primary font-label-caps text-[9px] font-bold tracking-widest px-6 py-3 cursor-pointer uppercase"
                >
                  CONTACT LUXURY CAR INDIA
                </button>
              </div>
            </section>

          </div>

        </div>

      </main>

      {/* FULLSCREEN PHOTO PREVIEW MODAL */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6 animate-fade-in">
          <button
            onClick={() => setActivePhoto(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[#DFD2C0] flex items-center justify-center text-[#082622] hover:text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined font-bold">close</span>
          </button>
          <img
            src={activePhoto}
            alt="Inspection Detail Fullscreen"
            className="max-w-full max-h-[85vh] object-contain rounded-xl border border-[#DFD2C0] shadow-2xl"
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
