"use client";

import React, { useState } from "react";

export default function FilterSection() {
  const [brand, setBrand] = useState("All Brands");
  const [model, setModel] = useState("All Models");
  const [budget, setBudget] = useState("Select Budget");
  const [year, setYear] = useState("All Years");

  const handleSearch = () => {
    window.location.href = `/browse?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}&budget=${encodeURIComponent(budget)}&year=${encodeURIComponent(year)}`;
  };

  return (
    <div className="relative z-20 w-full">
      <div className="glass-panel p-5 sm:p-7 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl border border-[#E5DACB]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-end">
          {/* SELECT BRAND */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#8A631E] font-bold uppercase">
              SELECT BRAND
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-[#FAF7F2] border-b-2 border-[#C5A059]/60 text-[#082622] font-semibold focus:border-[#8A631E] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Brands" className="bg-[#FFFFFF] text-[#082622]">All Brands</option>
              <option value="Rolls Royce" className="bg-[#FFFFFF] text-[#082622]">Rolls Royce</option>
              <option value="Lamborghini" className="bg-[#FFFFFF] text-[#082622]">Lamborghini</option>
              <option value="Ferrari" className="bg-[#FFFFFF] text-[#082622]">Ferrari</option>
              <option value="Bentley" className="bg-[#FFFFFF] text-[#082622]">Bentley</option>
              <option value="Porsche" className="bg-[#FFFFFF] text-[#082622]">Porsche</option>
              <option value="Jaguar" className="bg-[#FFFFFF] text-[#082622]">Jaguar</option>
              <option value="Mercedes-Benz" className="bg-[#FFFFFF] text-[#082622]">Mercedes-Benz</option>
              <option value="BMW" className="bg-[#FFFFFF] text-[#082622]">BMW</option>
            </select>
          </div>

          {/* SELECT MODEL */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#8A631E] font-bold uppercase">
              SELECT MODEL
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-[#FAF7F2] border-b-2 border-[#C5A059]/60 text-[#082622] font-semibold focus:border-[#8A631E] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Models" className="bg-[#FFFFFF] text-[#082622]">All Models</option>
              <option value="Ghost" className="bg-[#FFFFFF] text-[#082622]">Ghost</option>
              <option value="Aventador" className="bg-[#FFFFFF] text-[#082622]">Aventador</option>
              <option value="SF90 Stradale" className="bg-[#FFFFFF] text-[#082622]">SF90 Stradale</option>
              <option value="Continental GT" className="bg-[#FFFFFF] text-[#082622]">Continental GT</option>
              <option value="911 Carrera / GT3" className="bg-[#FFFFFF] text-[#082622]">911 Carrera / GT3</option>
              <option value="F-Type" className="bg-[#FFFFFF] text-[#082622]">F-Type</option>
            </select>
          </div>

          {/* BUDGET RANGE */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#8A631E] font-bold uppercase">
              BUDGET RANGE
            </label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#FAF7F2] border-b-2 border-[#C5A059]/60 text-[#082622] font-semibold focus:border-[#8A631E] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="Select Budget" className="bg-[#FFFFFF] text-[#082622]">Select Budget</option>
              <option value="50 Lakh - 1 Cr" className="bg-[#FFFFFF] text-[#082622]">₹50 Lakh - ₹1 Cr</option>
              <option value="1 Cr - 3 Cr" className="bg-[#FFFFFF] text-[#082622]">₹1 Cr - ₹3 Cr</option>
              <option value="3 Cr - 5 Cr" className="bg-[#FFFFFF] text-[#082622]">₹3 Cr - ₹5 Cr</option>
              <option value="5 Cr+" className="bg-[#FFFFFF] text-[#082622]">₹5 Cr+</option>
            </select>
          </div>

          {/* MANUFACTURE YEAR */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#8A631E] font-bold uppercase">
              MANUFACTURE YEAR
            </label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-[#FAF7F2] border-b-2 border-[#C5A059]/60 text-[#082622] font-semibold focus:border-[#8A631E] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Years" className="bg-[#FFFFFF] text-[#082622]">All Years</option>
              <option value="2024" className="bg-[#FFFFFF] text-[#082622]">2024</option>
              <option value="2023" className="bg-[#FFFFFF] text-[#082622]">2023</option>
              <option value="2022" className="bg-[#FFFFFF] text-[#082622]">2022</option>
              <option value="2021" className="bg-[#FFFFFF] text-[#082622]">2021</option>
              <option value="2020" className="bg-[#FFFFFF] text-[#082622]">2020 &amp; Older</option>
            </select>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="w-full sm:col-span-2 lg:col-span-1 pt-2 sm:pt-0">
            <button
              onClick={handleSearch}
              className="w-full bg-gradient-to-r from-[#DFBA73] via-[#FFF3B0] to-[#C29339] text-[#082622] font-label-caps text-xs font-black tracking-[0.16em] py-3.5 sm:py-3 rounded-xl flex items-center justify-center gap-2 hover:brightness-105 hover:shadow-[0_0_20px_rgba(197,160,89,0.35)] transition-all cursor-pointer uppercase shadow-md"
            >
              <span className="material-symbols-outlined text-base font-bold">search</span>
              <span>SEARCH</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
