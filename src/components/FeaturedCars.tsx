"use client";

import React, { useState } from "react";

interface Car {
  id: string;
  brand: string;
  name: string;
  year: number;
  kms: string;
  engine: string;
  price: string;
  imageUrl: string;
  verified: boolean;
}

const FEATURED_CARS: Car[] = [
  {
    id: "car-1",
    brand: "Ferrari",
    name: "Ferrari SF90 Stradale",
    year: 2022,
    kms: "4,200 KM",
    engine: "V8 HYBRID",
    price: "₹7.2 Cr",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
  {
    id: "car-2",
    brand: "Lamborghini",
    name: "Lamborghini Aventador SVJ",
    year: 2021,
    kms: "2,800 KM",
    engine: "V12",
    price: "₹8.9 Cr",
    imageUrl: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
  {
    id: "car-3",
    brand: "Rolls Royce",
    name: "Rolls Royce Ghost",
    year: 2023,
    kms: "1,500 KM",
    engine: "V12",
    price: "₹9.5 Cr",
    imageUrl: "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
  {
    id: "car-4",
    brand: "Bentley",
    name: "Bentley Continental GT",
    year: 2021,
    kms: "8,900 KM",
    engine: "W12",
    price: "₹4.8 Cr",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
  {
    id: "car-5",
    brand: "Porsche",
    name: "Porsche 911 GT3 RS",
    year: 2023,
    kms: "950 KM",
    engine: "FLAT-6",
    price: "₹3.8 Cr",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
  {
    id: "car-6",
    brand: "Aston Martin",
    name: "Aston Martin DBS Superleggera",
    year: 2022,
    kms: "3,100 KM",
    engine: "V12 TWIN-TURBO",
    price: "₹5.2 Cr",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=80",
    verified: true,
  },
];

const BRANDS = ["ALL", "FERRARI", "LAMBORGHINI", "ROLLS ROYCE", "BENTLEY", "PORSCHE", "ASTON MARTIN"];

export default function FeaturedCars() {
  const [selectedBrand, setSelectedBrand] = useState("ALL");

  const handleBookInspection = (carName: string) => {
    alert(`Booking verified inspection request for: ${carName}`);
  };

  const filteredCars = selectedBrand === "ALL"
    ? FEATURED_CARS
    : FEATURED_CARS.filter(car => car.brand.toUpperCase() === selectedBrand);

  return (
    <section className="mb-section-gap transition-all duration-1000 ease-out">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        
        {/* Header Block */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="font-label-caps text-label-caps text-primary tracking-widest block mb-4 text-xs font-bold">
              EXCLUSIVELY CURATED
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Featured Luxury Cars
            </h2>
          </div>
          <a
            className="text-primary font-label-caps text-label-caps hover:translate-x-2 transition-transform flex items-center gap-2 text-xs font-bold"
            href="#"
          >
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        {/* Brand Selection Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-x-8 overflow-x-auto pb-4 mb-16 border-b border-[#E5DACB] font-label-caps text-[11px] tracking-[0.2em] font-bold uppercase select-none scrollbar-none whitespace-nowrap">
          {BRANDS.map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBrand(b)}
              className={`hover:text-[#C5A059] transition-all duration-300 cursor-pointer pb-2 border-b-2 font-bold ${
                selectedBrand === b 
                  ? "text-[#C5A059] border-[#C5A059]" 
                  : "text-[#5C534E] border-transparent hover:border-[#C5A059]/40"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Cars Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter min-h-[380px]">
          {filteredCars.map((car) => (
            <a key={car.id} href={`/cars/${car.id}`} className="group cursor-pointer animate-fade-in block bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DACB] hover:border-[#C5A059] shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-[16/10] overflow-hidden mb-5 rounded-xl border border-[#E5DACB]/50 transition-all duration-500">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${car.imageUrl}')` }}
                />
                {car.verified && (
                  <div className="absolute top-4 left-4 bg-[#082622] text-[#FFFFFF] px-3.5 py-1 rounded font-label-caps text-[9px] font-bold tracking-widest shadow-md">
                    VERIFIED
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-headline-md text-xl text-[#082622] font-bold mb-1 group-hover:text-[#C5A059] transition-colors">
                    {car.name}
                  </h3>
                  <div className="flex gap-3 font-label-caps text-[10px] text-[#5C534E] font-semibold tracking-wider">
                    <span>{car.year}</span>
                    <span>•</span>
                    <span>{car.kms}</span>
                    <span>•</span>
                    <span>{car.engine}</span>
                  </div>
                </div>
                <div className="text-[#8A631E] font-price-display text-price-display font-extrabold text-lg">
                  {car.price}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleBookInspection(car.name);
                }}
                className="w-full border border-[#DFD2C0] bg-[#FAF7F2] rounded-xl font-label-caps text-label-caps py-3 text-[#082622] hover:bg-[#082622] hover:text-[#FFFFFF] hover:border-[#082622] transition-all cursor-pointer font-bold text-xs tracking-widest shadow-xs"
              >
                BOOK INSPECTION
              </button>
            </a>
          ))}
          {filteredCars.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center text-on-surface-variant/40">
              <span className="material-symbols-outlined text-4xl mb-4">search_off</span>
              <p className="text-sm font-medium">No luxury cars available under this brand selection</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
