"use client";

import React, { useState, useEffect, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getStoredCars, CarListing } from "@/lib/carInventoryStorage";

interface Car {
  id: string;
  brand: string;
  name: string;
  variant: string;
  year: number;
  kms: string;
  kmValue: number;
  fuel: string;
  transmission: string;
  price: string;
  priceValue: number; // in Lakhs
  location: string;
  imageUrl: string;
  verified: boolean;
  engineSize?: string;
  power?: string;
  owners?: string;
  registration?: string;
  color?: string;
  description?: string;
}

const CARS_DATABASE: Car[] = [
  {
    id: "car-1",
    brand: "BMW",
    name: "BMW X5 xDrive40i",
    variant: "M Sport Package",
    year: 2023,
    kms: "18,400 KM",
    kmValue: 18400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹78.50 Lakh",
    priceValue: 78.5,
    location: "Gurgaon, Haryana",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "2998 cc",
    power: "335 HP",
    owners: "1st Owner",
    registration: "Haryana (HR26)",
    color: "Black Sapphire Metallic"
  },
  {
    id: "car-2",
    brand: "Porsche",
    name: "Porsche 911 Carrera S",
    variant: "PDK Coupe",
    year: 2022,
    kms: "5,400 KM",
    kmValue: 5400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹1.65 Crore",
    priceValue: 165.0,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "2981 cc",
    power: "444 HP",
    owners: "1st Owner",
    registration: "Maharashtra (MH02)",
    color: "Racing Yellow"
  },
  {
    id: "car-3",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz E-Class E350d",
    variant: "Elite Expression",
    year: 2021,
    kms: "24,000 KM",
    kmValue: 24000,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹68.00 Lakh",
    priceValue: 68.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "2925 cc",
    power: "282 HP",
    owners: "1st Owner",
    registration: "Karnataka (KA03)",
    color: "Obsidian Black"
  },
  {
    id: "car-4",
    brand: "Audi",
    name: "Audi Q7 55 TFSI",
    variant: "Technology Pack",
    year: 2022,
    kms: "12,500 KM",
    kmValue: 12500,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹74.00 Lakh",
    priceValue: 74.0,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "2995 cc",
    power: "335 HP",
    owners: "1st Owner",
    registration: "Delhi (DL3C)",
    color: "Navarra Blue Metallic"
  },
  {
    id: "car-5",
    brand: "Land Rover",
    name: "Land Rover Defender 110",
    variant: "HSE Luxury",
    year: 2023,
    kms: "8,900 KM",
    kmValue: 8900,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹1.25 Crore",
    priceValue: 125.0,
    location: "Hyderabad, Telangana",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "2997 cc",
    power: "296 HP",
    owners: "1st Owner",
    registration: "Telangana (TS09)",
    color: "Pangea Green"
  },
  {
    id: "car-6",
    brand: "Volvo",
    name: "Volvo XC90 B6",
    variant: "Inscription",
    year: 2022,
    kms: "19,200 KM",
    kmValue: 19200,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹82.00 Lakh",
    priceValue: 82.0,
    location: "Chennai, Tamil Nadu",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    verified: true,
    engineSize: "1969 cc",
    power: "300 HP",
    owners: "1st Owner",
    registration: "Tamil Nadu (TN07)",
    color: "Crystal White Metallic"
  }
];

export default function CarDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [car, setCar] = useState<Car>(() => {
    return CARS_DATABASE.find((c) => c.id === id) || CARS_DATABASE[0];
  });

  useEffect(() => {
    const list = getStoredCars();
    const found = list.find((c: any) => c.id === id);
    if (found) {
      setCar({
        ...found,
        engineSize: found.engineSize || "V8 Twin-Turbo Luxury Spec",
        power: found.power || "450 HP",
        owners: found.owners || "1st Owner",
        registration: found.registration || found.location,
        color: found.color || "Bespoke Finish",
      } as any);
    }
  }, [id]);

  // Gallery images list
  const galleryImages = [
    car.imageUrl,
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80", // Exterior Rear
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80", // Side Profile
    "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80", // Interior Console
    "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80", // Dashboard Cockpit
    "https://images.unsplash.com/photo-1562601579-599dec554e8e?auto=format&fit=crop&w=1200&q=80"  // Premium Seats
  ];

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [isEnquireOpen, setIsEnquireOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // EMI Calculator Inputs (Price converted to Rupees)
  const [calcPrice, setCalcPrice] = useState(car.priceValue * 100000);
  const [downPayment, setDownPayment] = useState(1500000);
  const [tenureYears, setTenureYears] = useState(5);
  const [interestRate, setInterestRate] = useState(9.5);
  const [estimatedEMI, setEstimatedEMI] = useState(0);

  // Form states
  const [testDriveDate, setTestDriveDate] = useState("");
  const [testDriveTime, setTestDriveTime] = useState("");
  const [testDriveLoc, setTestDriveLoc] = useState("Home Delivery");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [offerVal, setOfferVal] = useState("");

  useEffect(() => {
    const P = calcPrice - downPayment;
    if (P <= 0) {
      setEstimatedEMI(0);
      return;
    }
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEstimatedEMI(Math.round(emi));
  }, [calcPrice, downPayment, tenureYears, interestRate]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const formatRupee = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] relative">
      <Navbar />

      <main className="pt-32 pb-24 max-w-container-max mx-auto px-margin-desktop space-y-12">
        
        {/* Row 1: Gallery & Quick Purchase Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Gallery */}
          <div className="lg:col-span-8 space-y-6">
            <div className="relative aspect-[16/10] bg-[#3B1327] rounded-2xl overflow-hidden border border-[#FFE0EB]/20 shadow-xl">
              <div
                className="w-full h-full bg-cover bg-center transition-all duration-700"
                style={{ backgroundImage: `url('${galleryImages[activeImgIndex]}')` }}
              />
              
              {/* Inspection Badge */}
              <div className="absolute top-4 left-4 bg-[#BE2C55] text-[#FFE0EB] px-4 py-1.5 rounded font-label-caps text-[9px] font-bold tracking-widest shadow">
                ✓ 250+ POINT INSPECTED
              </div>

              {/* Prev / Next controls */}
              <button
                onClick={() => setActiveImgIndex(prev => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#2A0C1B]/90 border border-[#FFE0EB]/30 flex items-center justify-center text-[#FFE0EB] hover:border-[#BE2C55] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
              </button>
              <button
                onClick={() => setActiveImgIndex(prev => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#2A0C1B]/90 border border-[#FFE0EB]/30 flex items-center justify-center text-[#FFE0EB] hover:border-[#BE2C55] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
            </div>

            {/* Thumbnails Row */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none whitespace-nowrap">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative w-24 aspect-[16/10] bg-cover bg-center rounded-lg border overflow-hidden shrink-0 transition-all ${
                    activeImgIndex === idx ? "border-[#BE2C55] scale-[1.03] shadow" : "border-[#FFE0EB]/20 opacity-55 hover:opacity-85"
                  }`}
                  style={{ backgroundImage: `url('${img}')` }}
                />
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Action Buy Deck */}
          <div className="lg:col-span-4 border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 space-y-6 shadow-2xl relative">
            <div>
              <span className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-[#F3C4D5] block uppercase">
                {car.brand} • {car.year}
              </span>
              <h1 className="font-serif text-2xl lg:text-3xl font-bold text-[#FFE0EB] mt-1.5 uppercase leading-tight">
                {car.name}
              </h1>
              <span className="text-[11px] text-[#D99BB2] font-bold uppercase tracking-wider block mt-1">
                {car.variant}
              </span>
            </div>

            <div className="border-t border-b border-[#FFE0EB]/15 py-5 space-y-2">
              <div className="text-3xl font-bold font-price-display text-[#FF6B96]">
                {car.price}
              </div>
              <div className="text-[10px] text-[#D99BB2] font-semibold uppercase tracking-wider">
                ESTIMATED EMI FROM {formatRupee(estimatedEMI)}/MONTH
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#F3C4D5] pt-2 font-medium">
                <span className="material-symbols-outlined text-xs text-[#FF6B96]">location_on</span>
                <span>{car.location}</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 text-center border-b border-[#FFE0EB]/15 pb-5 text-[8px] font-bold uppercase text-[#F3C4D5]">
              <div className="flex flex-col items-center p-2 bg-[#210915] border border-[#FFE0EB]/15 rounded-lg">
                <span className="material-symbols-outlined text-xs mb-1">verified_user</span>
                <span>OWNER VERIFIED</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-[#210915] border border-[#FFE0EB]/15 rounded-lg">
                <span className="material-symbols-outlined text-xs mb-1">fact_check</span>
                <span>INSPECTED</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-[#210915] border border-[#FFE0EB]/15 rounded-lg">
                <span className="material-symbols-outlined text-xs mb-1">description</span>
                <span>DOCS VERIFIED</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <button
                onClick={() => setIsTestDriveOpen(true)}
                className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl hover:brightness-105 hover:shadow-[0_4px_20px_rgba(190,44,85,0.45)] hover:scale-[1.01] transition-all cursor-pointer shadow-md uppercase"
              >
                BOOK TEST DRIVE
              </button>
              <button
                onClick={() => setIsOfferOpen(true)}
                className="w-full bg-[#210915] border border-[#FFE0EB]/40 text-[#FFE0EB] font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl hover:bg-[#45162D] hover:border-[#BE2C55] transition-all cursor-pointer uppercase shadow-xs"
              >
                MAKE AN OFFER
              </button>
              <button
                onClick={() => setIsEnquireOpen(true)}
                className="w-full text-center text-[10px] font-label-caps tracking-widest text-[#D99BB2] hover:text-[#FF6B96] transition-colors cursor-pointer uppercase font-bold"
              >
                ENQUIRE NOW
              </button>
            </div>

          </div>
        </div>

        {/* Vehicle Overview / Description Section */}
        {car.description && (
          <section className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#BE2C55]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-[#F3C4D5] mb-2 block uppercase">
                ✦ CURATOR OVERVIEW &amp; VEHICLE DETAILS
              </span>
              <p className="text-sm sm:text-base text-[#FFE0EB] leading-relaxed font-normal">
                {car.description}
              </p>
            </div>
          </section>
        )}

        {/* Row 2: Specifications Panel */}
        <section className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 shadow-xl">
          <h2 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-[#F3C4D5] mb-8 uppercase">
            QUICK SPECIFICATIONS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center select-none">
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">YEAR</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.year}</span>
            </div>
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">KM DRIVEN</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.kms}</span>
            </div>
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">FUEL</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.fuel.toUpperCase()}</span>
            </div>
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">TRANSMISSION</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.transmission.toUpperCase()}</span>
            </div>
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">ENGINE</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.engineSize}</span>
            </div>
            <div className="flex flex-col p-4 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl">
              <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider mb-2">POWER</span>
              <span className="text-sm font-bold text-[#FFE0EB]">{car.power}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-[#FFE0EB]/15 text-xs font-semibold text-[#FFE0EB]">
            <div>
              <span className="text-[#D99BB2] block mb-1">Ownership</span>
              <span>{car.owners}</span>
            </div>
            <div>
              <span className="text-[#D99BB2] block mb-1">Registration</span>
              <span>{car.registration}</span>
            </div>
            <div>
              <span className="text-[#D99BB2] block mb-1">Exterior Colour</span>
              <span>{car.color}</span>
            </div>
            <div>
              <span className="text-[#D99BB2] block mb-1">Insurance</span>
              <span>Valid till Dec 2026</span>
            </div>
          </div>
        </section>

        {/* Row 3: 250+ Point Inspection — Trust Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 lg:p-12 shadow-xl relative overflow-hidden">
          <div className="lg:col-span-5 space-y-6 z-10">
            <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] uppercase block">
              250+ POINT INSPECTION REPORT
            </span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB] leading-tight">
              PROVEN HEALTH STATUS
            </h2>
            <p className="text-xs text-[#D99BB2] leading-relaxed max-w-sm">
              Professionally inspected across mechanical, electrical, interior and exterior components to ensure ultimate luxury performance.
            </p>

            <div className="flex items-end gap-5 pt-4">
              <div className="text-5xl font-light text-[#FFE0EB] tracking-tighter">92 <span className="text-2xl text-[#D99BB2]">/ 100</span></div>
              <div className="flex flex-col pb-1">
                <span className="text-[10px] font-label-caps tracking-widest text-[#FF6B96] font-bold">EXCELLENT CONDITION</span>
                <span className="text-[8.5px] text-[#D99BB2] font-medium tracking-wide mt-0.5">Tested on Aug 19, 2026</span>
              </div>
            </div>

            <a
              href={`/cars/${car.id}/report`}
              className="font-label-caps text-[10px] tracking-widest text-[#FF6B96] hover:underline font-bold uppercase pt-6 block cursor-pointer"
            >
              VIEW FULL INSPECTION REPORT →
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-4 font-label-caps text-[9px] font-bold tracking-widest text-[#FFE0EB] z-10 select-none">
            {[
              { cat: "Exterior", val: 95 },
              { cat: "Interior", val: 94 },
              { cat: "Engine", val: 93 },
              { cat: "Transmission", val: 96 },
              { cat: "Suspension", val: 89 },
              { cat: "Brakes", val: 94 },
              { cat: "Tyres", val: 91 },
              { cat: "Electrical", val: 97 }
            ].map(item => (
              <div key={item.cat} className="space-y-1">
                <div className="flex justify-between">
                  <span>{item.cat.toUpperCase()}</span>
                  <span className="text-[#FF6B96]">{item.val}%</span>
                </div>
                <div className="w-full h-1 bg-[#210915] rounded overflow-hidden">
                  <div className="h-full bg-[#BE2C55]" style={{ width: `${item.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Row 4: Vehicle History & Service Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Timeline History */}
          <div className="lg:col-span-6 border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 space-y-6">
            <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-[#F3C4D5] uppercase">
              VEHICLE HISTORY
            </h3>
            
            <div className="relative pl-6 border-l border-[#FFE0EB]/30 space-y-6 font-medium text-xs text-[#FFE0EB]">
              <div className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 bg-[#BE2C55] rounded-full"></div>
                <span className="font-bold text-[#FF6B96]">2023</span>
                <p className="mt-1">First Registered</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 bg-[#FFE0EB]/65 rounded-full"></div>
                <span className="font-bold text-[#F3C4D5]">2023</span>
                <p className="mt-1">1st Owner Acquired</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 bg-[#FFE0EB]/65 rounded-full"></div>
                <span className="font-bold text-[#F3C4D5]">2024</span>
                <p className="mt-1">First Service Completed at 6,100 KM</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 bg-[#FFE0EB]/65 rounded-full"></div>
                <span className="font-bold text-[#F3C4D5]">2025</span>
                <p className="mt-1">General Service Completed at 12,400 KM</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 bg-[#BE2C55] rounded-full animate-pulse"></div>
                <span className="font-bold text-[#FFE0EB]">2026</span>
                <p className="mt-1">250+ Point Inspection Completed for Re-sale</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-[#FFE0EB]/15 text-[9px] font-bold text-[#F3C4D5] uppercase select-none">
              <span>✓ Ownership Verified</span>
              <span>✓ Service History OK</span>
              <span>✓ Insurance Verified</span>
              <span>✓ No Accident Reported</span>
            </div>
          </div>

          {/* Service History Table */}
          <div className="lg:col-span-6 border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 space-y-6">
            <h3 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-[#F3C4D5] uppercase">
              SERVICE RECOVERY DATA
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#FFE0EB]/15 font-label-caps text-[9px] tracking-wider text-[#FF6B96] font-bold">
                    <th className="pb-3 uppercase">DATE</th>
                    <th className="pb-3 text-right uppercase">KM</th>
                    <th className="pb-3 uppercase pl-4">SERVICE</th>
                    <th className="pb-3 uppercase">LOCATION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FFE0EB]/15 text-[#FFE0EB] font-medium">
                  <tr>
                    <td className="py-4">Mar 2026</td>
                    <td className="py-4 text-right">17,900</td>
                    <td className="py-4 pl-4">Full Service</td>
                    <td className="py-4">BMW Service</td>
                  </tr>
                  <tr>
                    <td className="py-4">Aug 2025</td>
                    <td className="py-4 text-right">12,400</td>
                    <td className="py-4 pl-4">General Service</td>
                    <td className="py-4">BMW Service</td>
                  </tr>
                  <tr>
                    <td className="py-4">Jan 2024</td>
                    <td className="py-4 text-right">6,100</td>
                    <td className="py-4 pl-4">First Service</td>
                    <td className="py-4">BMW Service</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Row 5: Finance Calculator */}
        <section className="border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row gap-10 items-center justify-between">
            <div className="space-y-4 max-w-sm">
              <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block uppercase">
                MAKE THIS CAR YOURS
              </span>
              <h3 className="font-headline-lg text-2xl text-[#FFE0EB] leading-tight">
                DYNAMIC FINANCE RATES
              </h3>
              <p className="text-xs text-[#D99BB2] leading-relaxed font-medium">
                Calculate your custom loans parameters. Interest rates verified by our partner banking terminals.
              </p>
              
              <div className="pt-4 space-y-1">
                <span className="font-label-caps text-[9px] text-[#D99BB2] tracking-wider font-bold">ESTIMATED EMI</span>
                <div className="text-3xl font-bold text-[#FFE0EB]">{formatRupee(estimatedEMI)} <span className="text-xs font-semibold text-[#D99BB2] font-sans">/ month</span></div>
              </div>

              <button
                onClick={() => alert("Connecting finance terminal credentials...")}
                className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest px-8 py-3 rounded-full hover:scale-105 transition-transform cursor-pointer uppercase shadow-md"
              >
                CHECK FINANCE ELIGIBILITY →
              </button>
            </div>

            {/* Inputs sliders grid */}
            <div className="w-full lg:max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-bold text-[#FFE0EB]">
              <div className="space-y-2">
                <div className="flex justify-between text-[#D99BB2] uppercase">
                  <span>CAR PRICE</span>
                  <span className="text-[#FFE0EB]">{formatRupee(calcPrice)}</span>
                </div>
                <input
                  type="range"
                  min={car.priceValue * 50000}
                  max={car.priceValue * 150000}
                  step={50000}
                  value={calcPrice}
                  onChange={(e) => setCalcPrice(parseFloat(e.target.value))}
                  className="w-full accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[#D99BB2] uppercase">
                  <span>DOWN PAYMENT</span>
                  <span className="text-[#FFE0EB]">{formatRupee(downPayment)}</span>
                </div>
                <input
                  type="range"
                  min={calcPrice * 0.1}
                  max={calcPrice * 0.8}
                  step={50000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(parseFloat(e.target.value))}
                  className="w-full accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[#D99BB2] uppercase">
                  <span>LOAN TENURE</span>
                  <span className="text-[#FFE0EB]">{tenureYears} Years</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={7}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(parseInt(e.target.value))}
                  className="w-full accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[#D99BB2] uppercase">
                  <span>INTEREST RATE</span>
                  <span className="text-[#FFE0EB]">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min={7.5}
                  max={14.0}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                  className="w-full accent-[#BE2C55] h-1 bg-[#4D1933] rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

          </div>
        </section>

        {/* Row 6: Features list */}
        <section className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8">
          <h2 className="font-label-caps text-[11px] tracking-[0.2em] font-bold text-[#F3C4D5] mb-8 uppercase">
            FEATURES &amp; EQUIPMENT
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-6 text-xs font-semibold text-[#FFE0EB]">
            {[
              "M Sport Package", "Panoramic Sunroof", "Adaptive Cruise Control",
              "360° Camera View", "Harman Kardon Audio", "Ventilated Seats",
              "Wireless Apple CarPlay", "Ambient Lighting", "Parking Assist Plus",
              "Live Cockpit Professional"
            ].map(feat => (
              <div key={feat} className="flex items-center gap-2 select-none">
                <span className="text-[#FF6B96] font-bold">✓</span>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Row 7: Seller Trust Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 shadow select-none">
          <div className="lg:col-span-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="w-16 h-16 rounded-full border border-[#FFE0EB]/30 bg-[#210915] flex items-center justify-center text-[#FFE0EB] text-xl font-bold shrink-0">
              {car.brand.charAt(0)}
            </div>
            <div>
              <span className="font-label-caps text-[9px] tracking-wider font-bold text-[#F3C4D5] block mb-1">SELLER</span>
              <h4 className="font-headline-md text-xl text-[#FFE0EB] font-bold">✓ VERIFIED PRIVATE OWNER</h4>
              <p className="text-[10px] text-[#D99BB2] mt-1 font-semibold uppercase tracking-wider">
                📍 {car.location.split(",")[0]} • MEMBER SINCE 2025
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 flex gap-4 w-full justify-end">
            <button
              onClick={() => alert("Initializing secure concierge chatbot console...")}
              className="flex-1 bg-[#210915] border border-[#FFE0EB]/40 text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3 rounded-xl hover:bg-[#45162D] hover:border-[#BE2C55] transition-all cursor-pointer uppercase"
            >
              CHAT WITH OWNER
            </button>
            <button
              onClick={() => alert("Concierge call requested. A callback is scheduled.")}
              className="flex-1 bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3 rounded-xl hover:scale-105 transition-all cursor-pointer uppercase font-bold"
            >
              REQUEST CALL
            </button>
          </div>
        </section>

        {/* Row 8: You May Also Like / Similars */}
        <section className="border-t border-[#FFE0EB]/15 pt-16">
          <div className="mb-12">
            <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block mb-3">RECOMMENDATIONS</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">YOU MAY ALSO LIKE</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CARS_DATABASE.filter(c => c.id !== car.id).slice(0, 3).map(simCar => (
              <div key={simCar.id} className="group bg-[#3B1327] border border-[#FFE0EB]/20 rounded-xl overflow-hidden hover:border-[#BE2C55]/50 transition-all duration-300 shadow-sm hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden shrink-0">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${simCar.imageUrl}')` }}
                  />
                  {simCar.verified && (
                    <div className="absolute top-4 left-4 bg-[#BE2C55] text-[#FFE0EB] px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest shadow">
                      ✓ INSPECTED
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-headline-md text-base text-[#FFE0EB] font-bold leading-tight">{simCar.name}</h4>
                      <span className="text-[9px] text-[#D99BB2] font-bold uppercase tracking-wider block mt-1">
                        {simCar.year} • {simCar.kms}
                      </span>
                    </div>
                    <div className="text-[#FF6B96] font-price-display text-xs font-bold">{simCar.price}</div>
                  </div>
                  <a
                    href={`/cars/${simCar.id}`}
                    className="block w-full text-center bg-[#210915] border border-[#FFE0EB]/30 hover:border-[#BE2C55] text-[#FFE0EB] hover:text-[#FF6B96] font-label-caps text-[9px] font-bold tracking-widest py-3 rounded-lg transition-colors uppercase"
                  >
                    VIEW DETAILS →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* MODAL 1: Book Test Drive Form */}
      {isTestDriveOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0C1B]/75 backdrop-blur-sm animate-fade-in p-6 select-none">
          <div className="w-full max-w-md bg-[#3B1327] border border-[#FFE0EB]/30 rounded-2xl p-8 shadow-2xl flex flex-col gap-5 animate-fade-up">
            <div className="flex justify-between items-center pb-3 border-b border-[#FFE0EB]/15">
              <span className="font-label-caps text-xs tracking-widest font-bold text-[#FFE0EB]">BOOK A TEST DRIVE</span>
              <button
                onClick={() => setIsTestDriveOpen(false)}
                className="w-7 h-7 rounded-full border border-[#FFE0EB]/25 flex items-center justify-center text-[#F3C4D5] hover:text-[#FF6B96] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            </div>
            
            <p className="text-[10px] text-[#D99BB2] font-medium">
              Preferred logistics coordinates for: <span className="text-[#FF6B96] font-semibold">{car.name}</span>
            </p>

            <div className="space-y-4 text-xs font-bold text-[#FFE0EB]">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">PREFERRED DATE</span>
                  <input
                    type="date"
                    value={testDriveDate}
                    onChange={(e) => setTestDriveDate(e.target.value)}
                    className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">PREFERRED TIME</span>
                  <input
                    type="time"
                    value={testDriveTime}
                    onChange={(e) => setTestDriveTime(e.target.value)}
                    className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">LOCATION</span>
                <select
                  value={testDriveLoc}
                  onChange={(e) => setTestDriveLoc(e.target.value)}
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB] cursor-pointer"
                >
                  <option value="Home Delivery" className="bg-[#3B1327]">Deliver to my location (Gurgaon)</option>
                  <option value="Showroom Private View" className="bg-[#3B1327]">Visit verified partner lounge</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">YOUR NAME</span>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">PHONE NUMBER</span>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
                />
              </div>
            </div>

            <button
              onClick={() => {
                alert("Test drive details submitted successfully. Our lounge rep will call you within 15 minutes.");
                setIsTestDriveOpen(false);
              }}
              className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3.5 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase w-full mt-2"
            >
              BOOK TEST DRIVE NOW
            </button>
          </div>
        </div>
      )}

      {/* MODAL 2: Make An Offer Form */}
      {isOfferOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0C1B]/75 backdrop-blur-sm animate-fade-in p-6 select-none">
          <div className="w-full max-w-sm bg-[#3B1327] border border-[#FFE0EB]/30 rounded-2xl p-8 shadow-2xl flex flex-col gap-5 animate-fade-up">
            <div className="flex justify-between items-center pb-3 border-b border-[#FFE0EB]/15">
              <span className="font-label-caps text-xs tracking-widest font-bold text-[#FFE0EB]">MAKE AN OFFER</span>
              <button
                onClick={() => setIsOfferOpen(false)}
                className="w-7 h-7 rounded-full border border-[#FFE0EB]/25 flex items-center justify-center text-[#F3C4D5] hover:text-[#FF6B96] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            </div>

            <div className="text-xs space-y-1 font-semibold">
              <span className="text-[#D99BB2]">Car Asking Price:</span>
              <div className="text-xl text-[#FF6B96] font-bold">{car.price}</div>
            </div>

            <div className="flex flex-col gap-2 text-xs font-bold">
              <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">YOUR OFFER</span>
              <input
                type="text"
                placeholder='e.g. "₹75L"'
                value={offerVal}
                onChange={(e) => setOfferVal(e.target.value)}
                className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-3 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
              />
            </div>

            <div className="flex flex-col gap-2 text-xs font-bold">
              <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">MESSAGE TO SELLER</span>
              <textarea
                placeholder="Include custom terms (optional)"
                rows={3}
                className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50 resize-none"
              />
            </div>

            <p className="text-[8px] text-[#D99BB2] leading-normal text-center">
              Your offer will be securely shared with the verified seller through Luxury Car India.
            </p>

            <button
              onClick={() => {
                alert(`Offer of ${offerVal} submitted to the verified owner. You will be notified on response.`);
                setIsOfferOpen(false);
              }}
              className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3.5 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase w-full"
            >
              SUBMIT OFFER
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: Enquire Now Form */}
      {isEnquireOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0C1B]/75 backdrop-blur-sm animate-fade-in p-6 select-none">
          <div className="w-full max-w-sm bg-[#3B1327] border border-[#FFE0EB]/30 rounded-2xl p-8 shadow-2xl flex flex-col gap-5 animate-fade-up">
            <div className="flex justify-between items-center pb-3 border-b border-[#FFE0EB]/15">
              <span className="font-label-caps text-xs tracking-widest font-bold text-[#FFE0EB]">ENQUIRE NOW</span>
              <button
                onClick={() => setIsEnquireOpen(false)}
                className="w-7 h-7 rounded-full border border-[#FFE0EB]/25 flex items-center justify-center text-[#F3C4D5] hover:text-[#FF6B96] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            </div>

            <p className="text-[10px] text-[#D99BB2] font-medium">
              Request details for: <span className="text-[#FF6B96] font-semibold">{car.name}</span>
            </p>

            <div className="space-y-4 text-xs font-bold text-[#FFE0EB]">
              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">YOUR NAME</span>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2.5 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">PHONE NUMBER</span>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2.5 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">EMAIL ADDRESS</span>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2.5 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label-caps text-[9px] text-[#F3C4D5] tracking-wider">MESSAGE</span>
                <textarea
                  placeholder="Ask our luxury concierge specialists a question..."
                  rows={3}
                  className="bg-[#210915] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 outline-none focus:border-[#BE2C55] text-[#FFE0EB] placeholder:text-[#D99BB2]/50 resize-none"
                />
              </div>
            </div>

            <button
              onClick={() => {
                alert("Enquiry submitted successfully. A luxury car specialist will contact you shortly.");
                setIsEnquireOpen(false);
              }}
              className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3.5 rounded-xl hover:scale-[1.01] transition-transform cursor-pointer uppercase w-full mt-2"
            >
              SUBMIT ENQUIRY
            </button>
          </div>
        </div>
      )}

      {/* Sticky Action Footer Bar (Desktop & Mobile) */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 w-full bg-[#2A0C1B]/95 border-t border-[#FFE0EB]/20 backdrop-blur-md py-4 px-6 z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.6)] animate-fade-in">
          <div className="max-w-container-max mx-auto flex items-center justify-between gap-6">
            
            {/* Left title info */}
            <div className="flex items-center gap-6">
              <div className="hidden sm:block">
                <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider block">VEHICLE</span>
                <span className="text-xs font-bold text-[#FFE0EB]">{car.name}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#D99BB2] font-bold uppercase tracking-wider block">PRICE</span>
                <span className="text-sm font-bold text-[#FF6B96] font-price-display">{car.price}</span>
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsTestDriveOpen(true)}
                className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[9px] font-bold tracking-widest px-6 py-2.5 rounded-lg hover:scale-105 transition-transform cursor-pointer uppercase"
              >
                BOOK TEST DRIVE
              </button>
              <button
                onClick={() => setIsOfferOpen(true)}
                className="hidden sm:inline-block bg-[#3B1327] border border-[#FFE0EB]/40 text-[#FFE0EB] font-label-caps text-[9px] font-bold tracking-widest px-6 py-2.5 rounded-lg hover:bg-[#45162D] hover:border-[#BE2C55] transition-all cursor-pointer uppercase"
              >
                MAKE AN OFFER
              </button>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
