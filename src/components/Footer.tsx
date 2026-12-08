"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Thank you for subscribing, ${email}!`);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#1C0711] border-t border-[#BE2C55]/35">
      <div className="max-w-container-max mx-auto px-margin-desktop py-section-gap flex flex-col md:flex-row justify-between gap-16">
        <div className="max-w-xs">
          <span className="font-headline-md text-3xl bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent tracking-tighter block mb-6 font-extrabold">
            LUXURY CAR INDIA
          </span>
          <p className="text-[#F3C4D5] mb-8 text-sm leading-relaxed">
            The private marketplace for the world&apos;s most exceptional automobiles. Buy directly, drive extraordinary.
          </p>
          <div className="flex gap-4">
            {["FB", "IG", "TW", "YT"].map((net) => (
              <a
                key={net}
                className="w-10 h-10 border border-[#FFE0EB]/30 bg-[#2A0C1B] rounded-full flex items-center justify-center hover:border-[#BE2C55] hover:text-[#FF6B96] text-[#FFE0EB] transition-all text-xs font-bold shadow-xs"
                href="#"
              >
                {net}
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12 lg:gap-24">
          <div>
            <h4 className="font-label-caps text-[#FFE0EB] mb-8 text-xs font-bold tracking-widest">MARKETPLACE</h4>
            <ul className="flex flex-col gap-4 text-[#F3C4D5] text-sm font-medium">
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/browse">
                  Browse Collection
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/rent">
                  Rent a Car
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/sell">
                  Sell Your Car
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/inspection">
                  Verified Only
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-caps text-[#FFE0EB] mb-8 text-xs font-bold tracking-widest">COMPANY</h4>
            <ul className="flex flex-col gap-4 text-[#F3C4D5] text-sm font-medium">
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/contact">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/finance">
                  Concierge Finance
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/contact">
                  Contact
                </a>
              </li>
              <li>
                <a className="hover:text-[#FF6B96] transition-colors" href="/admin">
                  Staff Command
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-sm">
          <h4 className="font-label-caps text-[#FFE0EB] mb-8 text-xs font-bold tracking-widest">STAY UPDATED</h4>
          <p className="text-[#F3C4D5] mb-6 text-sm">
            Join our private list for exclusive early access to rare vehicle drops.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              className="w-full bg-[#2A0C1B] border border-[#FFE0EB]/30 text-[#FFE0EB] rounded-xl focus:border-[#BE2C55] focus:ring-0 px-4 py-3 text-sm outline-none placeholder:text-[#F3C4D5]/60 shadow-xs"
              placeholder="Your Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-110 px-6 py-3 font-label-caps text-[10px] font-bold rounded-xl cursor-pointer uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(190,44,85,0.45)]"
            >
              JOIN
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop py-8 border-t border-[#FFE0EB]/15 flex flex-col md:flex-row justify-between text-[10px] font-label-caps text-[#F3C4D5] tracking-widest">
        <span>© {new Date().getFullYear()} LUXURY CAR INDIA. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-8 mt-4 md:mt-0 font-semibold">
          <a href="#" className="hover:text-[#FF6B96] transition-colors">
            PRIVACY POLICY
          </a>
          <a href="#" className="hover:text-[#FF6B96] transition-colors">
            PROVENANCE
          </a>
          <a href="#" className="hover:text-[#FF6B96] transition-colors">
            INVESTOR RELATIONS
          </a>
        </div>
      </div>
    </footer>
  );
}
