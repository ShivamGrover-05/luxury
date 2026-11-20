import React from "react";

const BRANDS = [
  "FERRARI",
  "LAMBORGHINI",
  "ROLLS ROYCE",
  "BENTLEY",
  "PORSCHE",
  "ASTON MARTIN",
];

export default function Brands() {
  return (
    <section className="py-24 border-y border-white/5 transition-all duration-1000 ease-out">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-wrap justify-between items-center gap-12 opacity-50">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="h-8 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer flex items-center gap-2"
            >
              <span className="font-headline-md text-2xl tracking-widest">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
