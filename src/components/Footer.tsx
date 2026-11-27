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
    <footer className="bg-[#F5EFEB] border-t border-[#E5DACB]">
      <div className="max-w-container-max mx-auto px-margin-desktop py-section-gap flex flex-col md:flex-row justify-between gap-16">
        <div className="max-w-xs">
          <span className="font-headline-md text-3xl text-gold-gradient tracking-tighter block mb-6 font-extrabold">
            LUXURY CAR INDIA
          </span>
          <p className="text-[#5C534E] mb-8 text-sm leading-relaxed">
            The private marketplace for the world&apos;s most exceptional automobiles. Buy directly, drive extraordinary.
          </p>
          <div className="flex gap-4">
            {["FB", "IG", "TW", "YT"].map((net) => (
              <a
                key={net}
                className="w-10 h-10 border border-[#DFD2C0] bg-[#FFFFFF] rounded-full flex items-center justify-center hover:border-[#C5A059] hover:text-[#C5A059] text-[#082622]/70 transition-all text-xs font-bold shadow-sm"
                href="#"
              >
                {net}
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12 lg:gap-24">
          <div>
            <h4 className="font-label-caps text-[#8A631E] mb-8 text-xs font-bold tracking-widest">MARKETPLACE</h4>
            <ul className="flex flex-col gap-4 text-[#5C534E] text-sm font-medium">
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/browse">
                  Browse Collection
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/rent">
                  Rent a Car
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/sell">
                  Sell Your Car
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/inspection">
                  Verified Only
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-caps text-[#8A631E] mb-8 text-xs font-bold tracking-widest">COMPANY</h4>
            <ul className="flex flex-col gap-4 text-[#5C534E] text-sm font-medium">
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/contact">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/finance">
                  Concierge Finance
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/contact">
                  Contact
                </a>
              </li>
              <li>
                <a className="hover:text-[#C5A059] transition-colors" href="/admin">
                  Staff Command
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-sm">
          <h4 className="font-label-caps text-[#8A631E] mb-8 text-xs font-bold tracking-widest">STAY UPDATED</h4>
          <p className="text-[#5C534E] mb-6 text-sm">
            Join our private list for exclusive early access to rare vehicle drops.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              className="w-full bg-[#FFFFFF] border border-[#E5DACB] text-[#082622] rounded-xl focus:border-[#C5A059] focus:ring-0 px-4 py-3 text-sm outline-none placeholder:text-[#5C534E]/50 shadow-sm"
              placeholder="Your Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="bg-[#082622] text-[#FFFFFF] hover:bg-[#C5A059] hover:text-[#082622] px-6 py-3 font-label-caps text-[10px] font-bold rounded-xl cursor-pointer uppercase tracking-widest transition-all"
            >
              JOIN
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop py-8 border-t border-[#E5DACB] flex flex-col md:flex-row justify-between text-[10px] font-label-caps text-[#5C534E] tracking-widest">
        <span>© {new Date().getFullYear()} LUXURY CAR INDIA. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-8 mt-4 md:mt-0 font-semibold">
          <a href="#" className="hover:text-[#C5A059] transition-colors">
            PRIVACY POLICY
          </a>
          <a href="#" className="hover:text-[#C5A059] transition-colors">
            PROVENANCE
          </a>
          <a href="#" className="hover:text-[#C5A059] transition-colors">
            INVESTOR RELATIONS
          </a>
        </div>
      </div>
    </footer>
  );
}
