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
    <section className="py-24 bg-[#FFE0EB] border-y border-[#BE2C55]/25 transition-all duration-1000 ease-out">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-wrap justify-between items-center gap-12 text-[#2A0C1B]/85">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="h-8 hover:text-[#BE2C55] transition-all duration-500 cursor-pointer flex items-center gap-2"
            >
              <span className="font-headline-md text-2xl tracking-widest">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

