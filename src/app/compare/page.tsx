"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface CarSpec {
  id: string;
  brand: string;
  name: string;
  shortName: string;
  variant: string;
  year: number;
  kms: string;
  kmValue: number;
  fuel: string;
  transmission: string;
  price: string;
  priceValue: number;
  location: string;
  imageUrl: string;
  engineSize: string;
  power: string;
  powerVal: number;
  torque: string;
  acceleration: string;
  accelVal: number;
  topSpeed: string;
  drivetrain: string;
  cylinders: string;
  owners: string;
  registration: string;
  color: string;
  inspectionScore: number;
  lastService: string;
  lastServiceKm: string;
  insurance: string;
  accidentHistory: string;
  exterior: number;
  interior: number;
  engine: number;
  transmission2: number;
  suspension: number;
  brakes: number;
  tyres: number;
  electrical: number;
  annualService: string;
  annualInsurance: string;
  tyreReplacement: string;
  brakeReplacement: string;
  bestFor: string;
  bestForDesc: string[];
  features: { [key: string]: boolean };
}

const ALL_CARS: CarSpec[] = [
  {
    id: "car-1",
    brand: "BMW",
    name: "BMW X5 xDrive40i",
    shortName: "BMW X5",
    variant: "M Sport Package",
    year: 2023,
    kms: "18,400 KM",
    kmValue: 18400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹78.50 Lakh",
    priceValue: 78.5,
    location: "Gurgaon, Haryana",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    engineSize: "3.0L Inline-6",
    power: "335 HP",
    powerVal: 335,
    torque: "450 Nm",
    acceleration: "5.5 sec",
    accelVal: 5.5,
    topSpeed: "250 km/h",
    drivetrain: "AWD (xDrive)",
    cylinders: "6",
    owners: "1st Owner",
    registration: "Haryana (HR26)",
    color: "Black Sapphire",
    inspectionScore: 92,
    lastService: "Mar 2026",
    lastServiceKm: "17,900 KM",
    insurance: "Valid till Dec 2026",
    accidentHistory: "None Reported",
    exterior: 95, interior: 94, engine: 93, transmission2: 96,
    suspension: 89, brakes: 94, tyres: 91, electrical: 97,
    annualService: "₹55,000",
    annualInsurance: "₹1,20,000",
    tyreReplacement: "₹80,000",
    brakeReplacement: "₹35,000",
    bestFor: "DAILY LUXURY",
    bestForDesc: ["Comfortable SUV", "Premium interior", "Family-friendly", "Long-distance driving"],
    features: {
      "Panoramic Sunroof": true,
      "Ventilated Seats": true,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": true,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": true,
      "Digital Cockpit": true,
    }
  },
  {
    id: "car-2",
    brand: "Porsche",
    name: "Porsche 911 Carrera S",
    shortName: "Porsche 911",
    variant: "PDK Coupe",
    year: 2022,
    kms: "5,400 KM",
    kmValue: 5400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹1.65 Crore",
    priceValue: 165,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
    engineSize: "3.0L Flat-6",
    power: "443 HP",
    powerVal: 443,
    torque: "530 Nm",
    acceleration: "3.7 sec",
    accelVal: 3.7,
    topSpeed: "308 km/h",
    drivetrain: "RWD",
    cylinders: "6",
    owners: "1st Owner",
    registration: "Maharashtra (MH02)",
    color: "Racing Yellow",
    inspectionScore: 95,
    lastService: "Jan 2026",
    lastServiceKm: "5,100 KM",
    insurance: "Valid till Aug 2026",
    accidentHistory: "None Reported",
    exterior: 97, interior: 96, engine: 95, transmission2: 98,
    suspension: 93, brakes: 97, tyres: 94, electrical: 98,
    annualService: "₹85,000",
    annualInsurance: "₹2,40,000",
    tyreReplacement: "₹1,20,000",
    brakeReplacement: "₹65,000",
    bestFor: "PERFORMANCE",
    bestForDesc: ["Sports driving", "Track capability", "Driver engagement", "Weekend thrills"],
    features: {
      "Panoramic Sunroof": false,
      "Ventilated Seats": true,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": true,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": false,
      "Digital Cockpit": true,
    }
  },
  {
    id: "car-3",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz E-Class E350d",
    shortName: "Mercedes E-Class",
    variant: "Elite Expression",
    year: 2021,
    kms: "24,000 KM",
    kmValue: 24000,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹68.00 Lakh",
    priceValue: 68,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
    engineSize: "3.0L Inline-6",
    power: "286 HP",
    powerVal: 286,
    torque: "600 Nm",
    acceleration: "5.7 sec",
    accelVal: 5.7,
    topSpeed: "250 km/h",
    drivetrain: "RWD",
    cylinders: "6",
    owners: "1st Owner",
    registration: "Karnataka (KA03)",
    color: "Obsidian Black",
    inspectionScore: 90,
    lastService: "Feb 2026",
    lastServiceKm: "23,500 KM",
    insurance: "Valid till Nov 2026",
    accidentHistory: "None Reported",
    exterior: 92, interior: 93, engine: 90, transmission2: 94,
    suspension: 88, brakes: 91, tyres: 89, electrical: 93,
    annualService: "₹45,000",
    annualInsurance: "₹95,000",
    tyreReplacement: "₹65,000",
    brakeReplacement: "₹28,000",
    bestFor: "EXECUTIVE COMFORT",
    bestForDesc: ["Rear-seat luxury", "Business travel", "Daily commuting", "Refined silence"],
    features: {
      "Panoramic Sunroof": true,
      "Ventilated Seats": true,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": false,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": true,
      "Digital Cockpit": true,
    }
  },
  {
    id: "car-4",
    brand: "Audi",
    name: "Audi Q7 55 TFSI",
    shortName: "Audi Q7",
    variant: "Technology Pack",
    year: 2022,
    kms: "12,500 KM",
    kmValue: 12500,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹74.00 Lakh",
    priceValue: 74,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    engineSize: "3.0L V6",
    power: "335 HP",
    powerVal: 335,
    torque: "500 Nm",
    acceleration: "5.9 sec",
    accelVal: 5.9,
    topSpeed: "250 km/h",
    drivetrain: "AWD (Quattro)",
    cylinders: "6",
    owners: "1st Owner",
    registration: "Delhi (DL3C)",
    color: "Navarra Blue",
    inspectionScore: 91,
    lastService: "Apr 2026",
    lastServiceKm: "12,100 KM",
    insurance: "Valid till Sep 2026",
    accidentHistory: "None Reported",
    exterior: 93, interior: 92, engine: 91, transmission2: 95,
    suspension: 90, brakes: 93, tyres: 90, electrical: 95,
    annualService: "₹50,000",
    annualInsurance: "₹1,10,000",
    tyreReplacement: "₹75,000",
    brakeReplacement: "₹32,000",
    bestFor: "FAMILY LUXURY",
    bestForDesc: ["7-seat comfort", "Tech features", "AWD capability", "Long highway runs"],
    features: {
      "Panoramic Sunroof": true,
      "Ventilated Seats": false,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": true,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": true,
      "Digital Cockpit": true,
    }
  },
  {
    id: "car-5",
    brand: "Land Rover",
    name: "Land Rover Defender 110",
    shortName: "Defender 110",
    variant: "HSE Luxury",
    year: 2023,
    kms: "8,900 KM",
    kmValue: 8900,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹1.25 Crore",
    priceValue: 125,
    location: "Hyderabad, Telangana",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=80",
    engineSize: "3.0L Td6",
    power: "296 HP",
    powerVal: 296,
    torque: "650 Nm",
    acceleration: "7.9 sec",
    accelVal: 7.9,
    topSpeed: "191 km/h",
    drivetrain: "AWD (4x4)",
    cylinders: "6",
    owners: "1st Owner",
    registration: "Telangana (TS09)",
    color: "Pangea Green",
    inspectionScore: 93,
    lastService: "Jun 2026",
    lastServiceKm: "8,700 KM",
    insurance: "Valid till Jul 2027",
    accidentHistory: "None Reported",
    exterior: 94, interior: 93, engine: 92, transmission2: 95,
    suspension: 91, brakes: 93, tyres: 92, electrical: 96,
    annualService: "₹70,000",
    annualInsurance: "₹1,80,000",
    tyreReplacement: "₹90,000",
    brakeReplacement: "₹40,000",
    bestFor: "OFF-ROAD LUXURY",
    bestForDesc: ["Off-road adventure", "Rugged luxury", "Weekend escapes", "Commanding presence"],
    features: {
      "Panoramic Sunroof": false,
      "Ventilated Seats": true,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": true,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": true,
      "Digital Cockpit": true,
    }
  },
  {
    id: "car-6",
    brand: "Volvo",
    name: "Volvo XC90 B6",
    shortName: "Volvo XC90",
    variant: "Inscription",
    year: 2022,
    kms: "19,200 KM",
    kmValue: 19200,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹82.00 Lakh",
    priceValue: 82,
    location: "Chennai, Tamil Nadu",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    engineSize: "2.0L B6 MHEV",
    power: "300 HP",
    powerVal: 300,
    torque: "420 Nm",
    acceleration: "6.5 sec",
    accelVal: 6.5,
    topSpeed: "230 km/h",
    drivetrain: "AWD",
    cylinders: "4",
    owners: "1st Owner",
    registration: "Tamil Nadu (TN07)",
    color: "Crystal White",
    inspectionScore: 91,
    lastService: "Feb 2026",
    lastServiceKm: "18,900 KM",
    insurance: "Valid till May 2027",
    accidentHistory: "None Reported",
    exterior: 92, interior: 94, engine: 91, transmission2: 93,
    suspension: 90, brakes: 92, tyres: 89, electrical: 94,
    annualService: "₹42,000",
    annualInsurance: "₹1,05,000",
    tyreReplacement: "₹70,000",
    brakeReplacement: "₹30,000",
    bestFor: "SAFE FAMILY SUV",
    bestForDesc: ["Safest rated SUV", "Eco-friendly hybrid", "Scandinavian luxury", "Child-safety tech"],
    features: {
      "Panoramic Sunroof": true,
      "Ventilated Seats": true,
      "Heated Seats": true,
      "360° Camera": true,
      "Adaptive Cruise Control": true,
      "Premium Audio": true,
      "Apple CarPlay": true,
      "Android Auto": true,
      "Ambient Lighting": true,
      "Parking Assist": true,
      "Wireless Charging": true,
      "Digital Cockpit": true,
    }
  }
];

const FEATURE_LIST = [
  "Panoramic Sunroof", "Ventilated Seats", "Heated Seats", "360° Camera",
  "Adaptive Cruise Control", "Premium Audio", "Apple CarPlay", "Android Auto",
  "Ambient Lighting", "Parking Assist", "Wireless Charging", "Digital Cockpit"
];

const SAFETY_LIST = [
  "Airbags (6+)", "ABS", "Electronic Stability Control", "Adaptive Cruise Control",
  "Lane Keep Assist", "Blind Spot Monitoring", "Forward Collision Warning",
  "Auto Emergency Braking", "Parking Sensors", "360° Camera"
];

function ComparePageContent() {
  const searchParams = useSearchParams();
  const idsParam = searchParams.get("ids");
  const requestedIds = idsParam ? idsParam.split(",") : ["car-1", "car-2", "car-3"];

  const initialCars = ALL_CARS.filter(c => requestedIds.includes(c.id));
  const [cars, setCars] = useState<CarSpec[]>(
    initialCars.length >= 2 ? initialCars.slice(0, 3) : ALL_CARS.slice(0, 3)
  );
  const [mobileCar, setMobileCar] = useState(0);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResult, setAiResult] = useState<{ car: string; reasons: string[] } | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 380);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const removeCar = (id: string) => {
    if (cars.length <= 2) return;
    setCars(prev => prev.filter(c => c.id !== id));
  };

  const best = (vals: number[], higher = true) => {
    const sorted = [...vals].sort((a, b) => higher ? b - a : a - b);
    return sorted[0];
  };

  const isBest = (val: number, vals: number[], higher = true) => val === best(vals, higher);

  const handleAI = (e: React.FormEvent) => {
    e.preventDefault();
    const q = aiQuery.toLowerCase();
    let winner = cars[0];
    let reasons: string[] = [];

    if (q.includes("daily") || q.includes("city") || q.includes("comfort")) {
      winner = cars.find(c => c.bestFor.includes("DAILY") || c.bestFor.includes("COMFORT") || c.bestFor.includes("EXECUTIVE")) || cars[0];
      reasons = ["Best suited for city and daily commuting", "Premium interior comfort", "Lower running costs for everyday use"];
    } else if (q.includes("performance") || q.includes("fast") || q.includes("sport")) {
      winner = cars.find(c => c.powerVal === Math.max(...cars.map(c => c.powerVal))) || cars[0];
      reasons = ["Highest power output among compared cars", "Fastest 0–100 km/h time", "Engineered for performance driving"];
    } else if (q.includes("budget") || q.includes("price") || q.includes("value")) {
      winner = cars.find(c => c.priceValue === Math.min(...cars.map(c => c.priceValue))) || cars[0];
      reasons = ["Lowest listed price", "Best value for specifications offered", "Lower ownership running costs"];
    } else if (q.includes("condition") || q.includes("inspect")) {
      winner = cars.find(c => c.inspectionScore === Math.max(...cars.map(c => c.inspectionScore))) || cars[0];
      reasons = ["Highest inspection score", "Best mechanical and body condition", "Most recently serviced"];
    } else {
      winner = cars[0];
      reasons = ["All-round premium specifications", "Balanced performance and comfort", "Strong inspection score and verification"];
    }

    setAiResult({ car: winner.shortName, reasons });
  };

  return (
    <div className="min-h-screen bg-background text-[#082622] relative">
      <Navbar />

      {/* Sticky Comparison Bar */}
      {showSticky && (
        <div className="fixed top-0 left-0 w-full bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#DFD2C0] z-40 py-3 px-6 shadow-lg animate-fade-in">
          <div className="max-w-container-max mx-auto flex items-center justify-between gap-4">
            <span className="font-label-caps text-[9px] tracking-widest text-primary font-bold hidden sm:block">COMPARING</span>
            <div className="flex items-center gap-6 overflow-x-auto scrollbar-none">
              {cars.map(car => (
                <div key={car.id} className="flex items-center gap-2 shrink-0">
                  <div className="w-8 h-6 rounded bg-cover bg-center border border-[#DFD2C0]" style={{ backgroundImage: `url('${car.imageUrl}')` }} />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-on-surface font-label-caps whitespace-nowrap">{car.shortName}</span>
                    <span className="text-[8px] text-primary/80 font-bold">{car.price} · {car.inspectionScore}/100</span>
                  </div>
                </div>
              ))}
            </div>
            <a href="/browse" className="font-label-caps text-[9px] tracking-widest text-primary/60 hover:text-primary font-bold hidden sm:block whitespace-nowrap">
              CHANGE CARS
            </a>
          </div>
        </div>
      )}

      <main className="pt-32 pb-32 max-w-container-max mx-auto px-margin-desktop space-y-14">

        {/* Page Header */}
        <div className="text-center space-y-4">
          <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary block">SIDE-BY-SIDE ANALYSIS</span>
          <h1 className="font-sans text-3xl md:text-5xl font-bold uppercase bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] bg-clip-text text-transparent tracking-tight">
            COMPARE LUXURY CARS
          </h1>
          <p className="text-xs text-on-surface-variant/60 font-medium tracking-wide">
            Compare specifications, condition, pricing and ownership details side by side.
          </p>
          <div className="font-label-caps text-[10px] tracking-widest text-primary/80 font-bold pt-2">
            {cars.length} CARS SELECTED — {cars.map(c => c.shortName).join(" vs ")}
          </div>
        </div>

        {/* Mobile Car Selector Tabs */}
        <div className="flex lg:hidden items-center justify-center gap-3 overflow-x-auto scrollbar-none py-1">
          {cars.map((car, idx) => (
            <button
              key={car.id}
              onClick={() => setMobileCar(idx)}
              className={`px-4 py-2 rounded-full border font-label-caps text-[9px] font-bold tracking-widest whitespace-nowrap cursor-pointer transition-all ${mobileCar === idx ? "bg-primary text-black border-transparent" : "border-[#DFD2C0] text-on-surface-variant/70 hover:border-primary/50"}`}
            >
              {car.shortName}
            </button>
          ))}
        </div>

        {/* Car Header Cards */}
        <section className="grid gap-6" style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
          {cars.map((car, idx) => (
            <div key={car.id} className={`bg-[#FFFFFF]/80 border border-[#E5DACB] rounded-2xl overflow-hidden shadow-xl hover:border-primary/25 transition-all duration-300 ${idx !== mobileCar ? "hidden lg:block" : ""}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{ backgroundImage: `url('${car.imageUrl}')` }} />
                <div className="absolute top-3 left-3 bg-primary text-black px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest">✓ INSPECTED</div>
                <button
                  onClick={() => setWishlist(prev => prev.includes(car.id) ? prev.filter(x => x !== car.id) : [...prev, car.id])}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition-all backdrop-blur-sm ${wishlist.includes(car.id) ? "bg-primary border-transparent text-black" : "bg-[#FAF7F2] border-[#DFD2C0] text-[#082622] hover:text-primary"}`}
                >
                  <span className="material-symbols-outlined text-sm">{wishlist.includes(car.id) ? "favorite" : "favorite_border"}</span>
                </button>
              </div>
              <div className="p-5 space-y-3">
                <span className="font-label-caps text-[9px] tracking-widest text-primary/70 font-bold">{car.brand}</span>
                <h3 className="font-headline-md text-lg text-on-surface font-bold leading-tight">{car.name}</h3>
                <span className="text-[10px] text-on-surface-variant/40 block font-medium">{car.variant}</span>
                <div className="text-xl font-bold text-primary">{car.price}</div>
                <div className="text-[10px] text-on-surface-variant/60 flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>{car.location}</div>
                <div className="flex gap-2 pt-2">
                  <a href={`/cars/${car.id}`} className="flex-1 text-center bg-primary text-[#082622] font-label-caps text-[9px] font-bold tracking-widest py-2.5 rounded-lg hover:scale-[1.01] transition-transform cursor-pointer uppercase block">
                    VIEW DETAILS →
                  </a>
                  {cars.length > 2 && (
                    <button onClick={() => removeCar(car.id)} className="px-3 py-2.5 border border-[#DFD2C0] text-on-surface-variant/50 hover:border-red-500/40 hover:text-red-400 font-label-caps text-[9px] font-bold rounded-lg cursor-pointer transition-all">✕</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* AT A GLANCE SUMMARY TABLE */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">AT A GLANCE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-36">SPEC</th>
                  {cars.map(car => (
                    <th key={car.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{car.shortName}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-on-surface/85 font-medium">
                {[
                  { label: "PRICE", vals: cars.map(c => c.priceValue), display: cars.map(c => c.price), best: "low" },
                  { label: "YEAR", vals: cars.map(c => c.year), display: cars.map(c => String(c.year)), best: "high" },
                  { label: "KILOMETRES", vals: cars.map(c => c.kmValue), display: cars.map(c => c.kms), best: "low" },
                  { label: "FUEL", vals: [], display: cars.map(c => c.fuel), best: "none" },
                  { label: "TRANSMISSION", vals: [], display: cars.map(c => c.transmission), best: "none" },
                  { label: "OWNERSHIP", vals: [], display: cars.map(c => c.owners), best: "none" },
                  { label: "INSPECTION", vals: cars.map(c => c.inspectionScore), display: cars.map(c => `${c.inspectionScore}/100`), best: "high" },
                ].map(row => (
                  <tr key={row.label} className="hover:bg-white/[0.015] transition-colors">
                    <td className="px-6 py-3.5 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{row.label}</td>
                    {cars.map((car, idx) => {
                      const isTop = row.vals.length > 0 && isBest(row.vals[idx], row.vals, row.best === "high");
                      return (
                        <td key={car.id} className="px-4 py-3.5 text-center">
                          <span className={isTop ? "text-primary font-bold" : ""}>{row.display[idx]}</span>
                          {isTop && row.vals.length > 0 && <span className="ml-1.5 text-[7px] font-bold tracking-widest text-primary/60 hidden sm:inline">BEST</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* PRICE & VALUE */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">PRICE & VALUE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-40">METRIC</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-on-surface/85 font-medium">
                {[
                  { label: "Listed Price", vals: cars.map(c => c.priceValue), disp: cars.map(c => c.price), best: "low" },
                  { label: "Annual Service", vals: [], disp: cars.map(c => c.annualService), best: "none" },
                  { label: "Annual Insurance", vals: [], disp: cars.map(c => c.annualInsurance), best: "none" },
                  { label: "Tyre Replacement", vals: [], disp: cars.map(c => c.tyreReplacement), best: "none" },
                  { label: "Brake Replacement", vals: [], disp: cars.map(c => c.brakeReplacement), best: "none" },
                ].map(row => (
                  <tr key={row.label} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3.5 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{row.label.toUpperCase()}</td>
                    {cars.map((car, idx) => {
                      const isTop = row.vals.length > 0 && isBest(row.vals[idx], row.vals, row.best === "high");
                      return (
                        <td key={car.id} className="px-4 py-3.5 text-center">
                          <span className={isTop ? "text-primary font-bold" : ""}>{row.disp[idx]}</span>
                          {isTop && <span className="ml-1 text-[7px] font-bold text-primary/60 hidden sm:inline">BEST VALUE</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-6 py-3 text-[8px] text-on-surface-variant/30 font-medium italic border-t border-[#E5DACB]">
            Estimates are indicative and may vary based on usage, location and vehicle condition.
          </p>
        </section>

        {/* PERFORMANCE */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">PERFORMANCE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-40">SPECIFICATION</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-on-surface/85 font-medium">
                {[
                  { label: "Engine", vals: [], disp: cars.map(c => c.engineSize), best: "none" },
                  { label: "Power", vals: cars.map(c => c.powerVal), disp: cars.map(c => c.power), best: "high" },
                  { label: "Torque", vals: [], disp: cars.map(c => c.torque), best: "none" },
                  { label: "0–100 KM/H", vals: cars.map(c => c.accelVal), disp: cars.map(c => c.acceleration), best: "low" },
                  { label: "Top Speed", vals: [], disp: cars.map(c => c.topSpeed), best: "none" },
                  { label: "Drivetrain", vals: [], disp: cars.map(c => c.drivetrain), best: "none" },
                  { label: "Cylinders", vals: [], disp: cars.map(c => c.cylinders), best: "none" },
                ].map(row => (
                  <tr key={row.label} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3.5 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{row.label}</td>
                    {cars.map((car, idx) => {
                      const isTop = row.vals.length > 0 && isBest(row.vals[idx], row.vals, row.best === "high");
                      return (
                        <td key={car.id} className="px-4 py-3.5 text-center">
                          <span className={isTop ? "text-primary font-bold" : ""}>{row.disp[idx]}</span>
                          {isTop && <span className="ml-1 text-[7px] font-bold text-primary/60 hidden sm:inline">BEST</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* COMFORT & FEATURES */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">COMFORT & FEATURES</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-44">FEATURE</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {FEATURE_LIST.map(feat => (
                  <tr key={feat} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{feat.toUpperCase()}</td>
                    {cars.map(car => (
                      <td key={car.id} className="px-4 py-3 text-center">
                        {car.features[feat]
                          ? <span className="text-primary font-bold text-[10px]">✓</span>
                          : <span className="text-on-surface-variant/25 text-sm">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SAFETY */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">SAFETY & DRIVER ASSISTANCE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-44">FEATURE</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SAFETY_LIST.map(feat => (
                  <tr key={feat} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{feat.toUpperCase()}</td>
                    {cars.map(car => (
                      <td key={car.id} className="px-4 py-3 text-center">
                        <span className="text-primary font-bold text-[10px]">✓</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* VEHICLE CONDITION */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl p-8 space-y-8 shadow">
          <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary block">VEHICLE CONDITION</span>

          {/* Score headers */}
          <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
            {cars.map((car, idx) => {
              const maxScore = Math.max(...cars.map(c => c.inspectionScore));
              return (
                <div key={car.id} className={`text-center p-5 rounded-xl border ${idx !== mobileCar ? "hidden lg:block" : ""} ${car.inspectionScore === maxScore ? "border-primary/30 bg-primary/5" : "border-[#E5DACB] bg-[#FBF9F5]"}`}>
                  <span className="font-label-caps text-[9px] text-on-surface-variant/40 tracking-widest block mb-2">{car.shortName}</span>
                  <div className="text-3xl font-light text-primary">{car.inspectionScore}<span className="text-sm text-on-surface-variant/30">/100</span></div>
                  <div className="text-[9px] font-bold font-label-caps tracking-widest text-primary mt-1">
                    {car.inspectionScore >= 92 ? "EXCELLENT" : "VERY GOOD"}
                    {car.inspectionScore === maxScore && <span className="ml-1 text-[7px] text-primary/60">★ BEST</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Category bars */}
          <div className="space-y-4">
            {[
              { label: "EXTERIOR", key: "exterior" as keyof CarSpec },
              { label: "INTERIOR", key: "interior" as keyof CarSpec },
              { label: "ENGINE", key: "engine" as keyof CarSpec },
              { label: "TRANSMISSION", key: "transmission2" as keyof CarSpec },
              { label: "SUSPENSION", key: "suspension" as keyof CarSpec },
              { label: "BRAKES", key: "brakes" as keyof CarSpec },
              { label: "TYRES", key: "tyres" as keyof CarSpec },
              { label: "ELECTRICAL", key: "electrical" as keyof CarSpec },
            ].map(row => {
              const vals = cars.map(c => c[row.key] as number);
              const maxVal = Math.max(...vals);
              return (
                <div key={row.label} className="space-y-2">
                  <span className="font-label-caps text-[9px] tracking-widest text-on-surface-variant/40 font-bold">{row.label}</span>
                  <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
                    {cars.map((car, idx) => {
                      const val = car[row.key] as number;
                      return (
                        <div key={car.id} className={idx !== mobileCar ? "hidden lg:block" : ""}>
                          <div className="flex justify-between text-[9px] font-bold mb-1">
                            <span className="text-on-surface/50 font-label-caps hidden lg:block">{car.shortName}</span>
                            <span className={val === maxVal ? "text-primary" : "text-on-surface/70"}>{val}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#FAF7F2] rounded overflow-hidden">
                            <div className={`h-full ${val === maxVal ? "bg-primary" : "bg-primary/40"}`} style={{ width: `${val}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TRUST & VERIFICATION */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">TRUST & VERIFICATION</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-44">VERIFICATION</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {["Owner Verified", "250+ Pt Inspection", "Documents Verified", "VIN Verified", "Insurance Verified", "Service History", "Accident Check"].map(v => (
                  <tr key={v} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{v.toUpperCase()}</td>
                    {cars.map(c => (
                      <td key={c.id} className="px-4 py-3 text-center text-primary font-bold text-[10px]">✓</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 pb-5 pt-3 flex flex-wrap gap-6">
            {cars.map(car => (
              <a key={car.id} href={`/cars/${car.id}/report`} className="text-[9px] font-label-caps tracking-widest text-primary hover:underline font-bold cursor-pointer">
                {car.shortName} INSPECTION REPORT →
              </a>
            ))}
          </div>
        </section>

        {/* OWNERSHIP & SERVICE */}
        <section className="bg-[#FFFFFF]/60 border border-[#E5DACB] rounded-2xl overflow-hidden shadow">
          <div className="px-6 py-4 border-b border-[#E5DACB]">
            <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary">OWNERSHIP & SERVICE</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E5DACB]">
                  <th className="text-left px-6 py-3 font-label-caps text-[9px] tracking-wider text-on-surface-variant/40 w-44">DETAIL</th>
                  {cars.map(c => <th key={c.id} className="text-center px-4 py-3 font-label-caps text-[9px] tracking-wider text-primary font-bold">{c.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-on-surface/85 font-medium">
                {[
                  { label: "No. of Owners", disp: cars.map(c => c.owners) },
                  { label: "Last Service", disp: cars.map(c => c.lastService) },
                  { label: "Last Service KM", disp: cars.map(c => c.lastServiceKm) },
                  { label: "Insurance Status", disp: cars.map(c => c.insurance) },
                  { label: "Registration", disp: cars.map(c => c.registration) },
                  { label: "Accident History", disp: cars.map(c => c.accidentHistory) },
                  { label: "Service Network", disp: cars.map(c => `${c.brand} Authorised`) },
                ].map(row => (
                  <tr key={row.label} className="hover:bg-white/[0.015]">
                    <td className="px-6 py-3.5 font-label-caps text-[9px] tracking-widest text-on-surface-variant/40">{row.label.toUpperCase()}</td>
                    {cars.map((car, idx) => (
                      <td key={car.id} className="px-4 py-3.5 text-center">{row.disp[idx]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* WHICH CAR IS RIGHT FOR YOU */}
        <section className="space-y-6">
          <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary block">WHICH CAR IS RIGHT FOR YOU?</span>
          <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
            {cars.map((car, idx) => (
              <div key={car.id} className={`bg-[#FFFFFF]/70 border border-[#E5DACB] rounded-2xl p-6 hover:border-primary/30 transition-all space-y-4 ${idx !== mobileCar ? "hidden lg:block" : ""}`}>
                <span className="font-label-caps text-[9px] tracking-widest text-primary font-bold block">{car.shortName}</span>
                <h4 className="font-headline-md text-lg text-on-surface font-bold uppercase leading-tight">BEST FOR {car.bestFor}</h4>
                <ul className="space-y-2">
                  {car.bestForDesc.map(d => (
                    <li key={d} className="flex items-center gap-2 text-xs text-on-surface-variant/75 font-medium">
                      <span className="text-primary text-xs">→</span>{d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* AI RECOMMENDATION */}
        <section className="bg-[#FFFFFF] border border-[#DFD2C0] rounded-2xl p-8 lg:p-10 space-y-6 shadow-2xl">
          <div>
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-primary uppercase block mb-2">AI CONCIERGE</span>
            <h3 className="font-headline-md text-2xl text-on-surface font-bold">NEED HELP DECIDING?</h3>
            <p className="text-xs text-on-surface-variant/60 mt-2 font-medium">Tell our AI Concierge what matters most to you.</p>
          </div>

          <form onSubmit={handleAI} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={aiQuery}
              onChange={e => setAiQuery(e.target.value)}
              placeholder='e.g., "I need a luxury car for daily city driving under ₹80L"'
              className="flex-1 bg-[#FBF9F5] border border-primary/25 rounded-xl px-5 py-3.5 text-xs text-on-surface placeholder:text-on-surface-variant/30 outline-none focus:border-primary"
            />
            <button type="submit" className="bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest px-8 py-4 rounded-xl hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap uppercase shadow">
              RECOMMEND THE BEST CAR →
            </button>
          </form>

          {aiResult && (
            <div className="bg-[#FBF9F5] border border-[#DFD2C0] rounded-xl p-6 space-y-3 animate-fade-in">
              <div className="flex items-center gap-3">
                <span className="bg-primary text-black px-3 py-1 rounded font-label-caps text-[8px] font-bold tracking-widest">AI RECOMMENDATION</span>
              </div>
              <h4 className="font-headline-md text-xl text-on-surface font-bold">BEST MATCH: {aiResult.car}</h4>
              <ul className="space-y-2">
                {aiResult.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-on-surface-variant/75 font-medium">
                    <span className="text-primary font-bold mt-0.5">✓</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* FINAL VERDICT */}
        <section className="space-y-6">
          <span className="font-label-caps text-[11px] tracking-widest font-bold text-primary block">FINAL VERDICT</span>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { label: "BEST VALUE", winner: cars.reduce((a, b) => a.priceValue < b.priceValue ? a : b) },
              { label: "BEST PERFORMANCE", winner: cars.reduce((a, b) => a.powerVal > b.powerVal ? a : b) },
              { label: "BEST CONDITION", winner: cars.reduce((a, b) => a.inspectionScore > b.inspectionScore ? a : b) },
              { label: "LOWEST PRICE", winner: cars.reduce((a, b) => a.priceValue < b.priceValue ? a : b) },
              { label: "LOWEST KM", winner: cars.reduce((a, b) => a.kmValue < b.kmValue ? a : b) },
              { label: "NEWEST MODEL", winner: cars.reduce((a, b) => a.year > b.year ? a : b) },
            ].map(v => (
              <div key={v.label} className="bg-[#FFFFFF]/70 border border-[#DFD2C0] rounded-xl p-5 space-y-2">
                <span className="font-label-caps text-[8.5px] tracking-widest text-primary/60 font-bold">{v.label}</span>
                <div className="text-sm font-bold text-on-surface font-headline-md">{v.winner.shortName}</div>
                <div className="text-[9px] text-on-surface-variant/50 font-medium">{v.winner.price}</div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA GRID */}
        <section className="grid gap-6" style={{ gridTemplateColumns: `repeat(${cars.length}, minmax(0, 1fr))` }}>
          {cars.map((car, idx) => (
            <div key={car.id} className={`space-y-3 ${idx !== mobileCar ? "hidden lg:flex lg:flex-col" : "flex flex-col"}`}>
              <span className="font-label-caps text-[9px] tracking-widest text-primary/60 font-bold block">{car.shortName}</span>
              <a href={`/cars/${car.id}`} className="block text-center bg-primary text-[#082622] font-label-caps text-[10px] font-bold tracking-widest py-3.5 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase shadow-[0_4px_15px_rgba(212,175,55,0.15)]">
                VIEW DETAILS
              </a>
              <button
                onClick={() => alert(`Test drive requested for: ${car.name}`)}
                className="w-full bg-[#FFFFFF] border border-primary/35 text-primary font-label-caps text-[10px] font-bold tracking-widest py-3 rounded-xl hover:bg-primary/10 transition-all cursor-pointer uppercase"
              >
                BOOK TEST DRIVE
              </button>
              <button
                onClick={() => alert(`Offer modal for: ${car.name}`)}
                className="w-full text-center text-on-surface-variant/40 hover:text-primary font-label-caps text-[9px] font-bold tracking-widest py-2 cursor-pointer uppercase transition-colors"
              >
                MAKE AN OFFER
              </button>
            </div>
          ))}
        </section>

      </main>

      {/* Mobile sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-[#FBF9F5]/95 border-t border-[#DFD2C0] backdrop-blur-md py-3 px-5 z-30 flex items-center justify-between gap-4 lg:hidden shadow-lg">
        <span className="font-label-caps text-[9px] tracking-widest text-primary font-bold">{cars[mobileCar]?.shortName}</span>
        <div className="flex gap-3">
          <a href={`/cars/${cars[mobileCar]?.id}`} className="bg-primary text-[#082622] font-label-caps text-[9px] font-bold tracking-widest px-5 py-2.5 rounded-lg cursor-pointer uppercase">
            VIEW DETAILS
          </a>
          <button
            onClick={() => alert(`Test drive: ${cars[mobileCar]?.name}`)}
            className="border border-primary/35 text-primary font-label-caps text-[9px] font-bold tracking-widest px-5 py-2.5 rounded-lg cursor-pointer uppercase"
          >
            TEST DRIVE
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="text-[#082622] font-label-caps text-xs tracking-widest animate-pulse">LOADING COMPARISON...</span>
      </div>
    }>
      <ComparePageContent />
    </Suspense>
  );
}
