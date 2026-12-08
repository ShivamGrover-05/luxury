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
      <div className="glass-panel p-5 sm:p-7 md:p-10 rounded-2xl sm:rounded-3xl shadow-2xl border border-[#FFE0EB]/25">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-end">
          {/* SELECT BRAND */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#FFE0EB] font-bold uppercase">
              SELECT BRAND
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-[#210915] border-b-2 border-[#FFE0EB]/35 text-[#FFE0EB] font-semibold focus:border-[#BE2C55] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Brands" className="bg-[#2A0C1B] text-[#FFE0EB]">All Brands</option>
              <option value="Rolls Royce" className="bg-[#2A0C1B] text-[#FFE0EB]">Rolls Royce</option>
              <option value="Lamborghini" className="bg-[#2A0C1B] text-[#FFE0EB]">Lamborghini</option>
              <option value="Ferrari" className="bg-[#2A0C1B] text-[#FFE0EB]">Ferrari</option>
              <option value="Bentley" className="bg-[#2A0C1B] text-[#FFE0EB]">Bentley</option>
              <option value="Porsche" className="bg-[#2A0C1B] text-[#FFE0EB]">Porsche</option>
              <option value="Jaguar" className="bg-[#2A0C1B] text-[#FFE0EB]">Jaguar</option>
              <option value="Mercedes-Benz" className="bg-[#2A0C1B] text-[#FFE0EB]">Mercedes-Benz</option>
              <option value="BMW" className="bg-[#2A0C1B] text-[#FFE0EB]">BMW</option>
            </select>
          </div>

          {/* SELECT MODEL */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#FFE0EB] font-bold uppercase">
              SELECT MODEL
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-[#210915] border-b-2 border-[#FFE0EB]/35 text-[#FFE0EB] font-semibold focus:border-[#BE2C55] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Models" className="bg-[#2A0C1B] text-[#FFE0EB]">All Models</option>
              <option value="Ghost" className="bg-[#2A0C1B] text-[#FFE0EB]">Ghost</option>
              <option value="Aventador" className="bg-[#2A0C1B] text-[#FFE0EB]">Aventador</option>
              <option value="SF90 Stradale" className="bg-[#2A0C1B] text-[#FFE0EB]">SF90 Stradale</option>
              <option value="Continental GT" className="bg-[#2A0C1B] text-[#FFE0EB]">Continental GT</option>
              <option value="911 Carrera / GT3" className="bg-[#2A0C1B] text-[#FFE0EB]">911 Carrera / GT3</option>
              <option value="F-Type" className="bg-[#2A0C1B] text-[#FFE0EB]">F-Type</option>
            </select>
          </div>

          {/* BUDGET RANGE */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#FFE0EB] font-bold uppercase">
              BUDGET RANGE
            </label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#210915] border-b-2 border-[#FFE0EB]/35 text-[#FFE0EB] font-semibold focus:border-[#BE2C55] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="Select Budget" className="bg-[#2A0C1B] text-[#FFE0EB]">Select Budget</option>
              <option value="50 Lakh - 1 Cr" className="bg-[#2A0C1B] text-[#FFE0EB]">₹50 Lakh - ₹1 Cr</option>
              <option value="1 Cr - 3 Cr" className="bg-[#2A0C1B] text-[#FFE0EB]">₹1 Cr - ₹3 Cr</option>
              <option value="3 Cr - 5 Cr" className="bg-[#2A0C1B] text-[#FFE0EB]">₹3 Cr - ₹5 Cr</option>
              <option value="5 Cr+" className="bg-[#2A0C1B] text-[#FFE0EB]">₹5 Cr+</option>
            </select>
          </div>

          {/* MANUFACTURE YEAR */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-[10px] tracking-widest text-[#FFE0EB] font-bold uppercase">
              MANUFACTURE YEAR
            </label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-[#210915] border-b-2 border-[#FFE0EB]/35 text-[#FFE0EB] font-semibold focus:border-[#BE2C55] transition-all p-2.5 sm:p-2 text-sm outline-none cursor-pointer rounded-t-lg"
            >
              <option value="All Years" className="bg-[#2A0C1B] text-[#FFE0EB]">All Years</option>
              <option value="2024" className="bg-[#2A0C1B] text-[#FFE0EB]">2024</option>
              <option value="2023" className="bg-[#2A0C1B] text-[#FFE0EB]">2023</option>
              <option value="2022" className="bg-[#2A0C1B] text-[#FFE0EB]">2022</option>
              <option value="2021" className="bg-[#2A0C1B] text-[#FFE0EB]">2021</option>
              <option value="2020" className="bg-[#2A0C1B] text-[#FFE0EB]">2020 &amp; Older</option>
            </select>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="w-full sm:col-span-2 lg:col-span-1 pt-2 sm:pt-0">
            <button
              onClick={handleSearch}
              className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-black tracking-[0.16em] py-3.5 sm:py-3 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 hover:shadow-[0_0_24px_rgba(190,44,85,0.55)] transition-all cursor-pointer uppercase shadow-md"
            >
              <span className="material-symbols-outlined text-base">search</span>
              FIND CARS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
