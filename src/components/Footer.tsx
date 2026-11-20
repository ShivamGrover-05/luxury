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
    <footer className="bg-surface-container-lowest border-t border-primary/20">
      <div className="max-w-container-max mx-auto px-margin-desktop py-section-gap flex flex-col md:flex-row justify-between gap-16">
        <div className="max-w-xs">
          <span className="font-headline-md text-3xl text-primary tracking-tighter block mb-6">
            LUXURY CAR INDIA
          </span>
          <p className="text-on-surface-variant mb-8 text-sm leading-relaxed">
            The private marketplace for the world&apos;s most exceptional automobiles. Buy directly, drive extraordinary.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all text-xs font-bold"
              href="#"
            >
              FB
            </a>
            <a
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all text-xs font-bold"
              href="#"
            >
              IG
            </a>
            <a
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all text-xs font-bold"
              href="#"
            >
              TW
            </a>
            <a
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all text-xs font-bold"
              href="#"
            >
              YT
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12 lg:gap-24">
          <div>
            <h4 className="font-label-caps text-primary mb-8 text-xs font-bold tracking-widest">MARKETPLACE</h4>
            <ul className="flex flex-col gap-4 text-on-surface-variant text-sm">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Browse Collection
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Sell Your Car
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Verified Only
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Pricing Guide
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-caps text-primary mb-8 text-xs font-bold tracking-widest">COMPANY</h4>
            <ul className="flex flex-col gap-4 text-on-surface-variant text-sm">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Concierge Service
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Contact
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-sm">
          <h4 className="font-label-caps text-primary mb-8 text-xs font-bold tracking-widest">STAY UPDATED</h4>
          <p className="text-on-surface-variant mb-6 text-sm">
            Join our private list for exclusive early access to rare vehicle drops.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-0">
            <input
              className="w-full bg-surface-container-high border border-white/10 text-on-surface focus:border-primary focus:ring-0 px-4 py-3 text-sm outline-none"
              placeholder="Your Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="bg-primary text-on-primary px-6 py-3 font-label-caps text-[10px] cursor-pointer">
              JOIN
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop py-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-[10px] font-label-caps text-on-tertiary-fixed-variant tracking-widest">
        <span>© {new Date().getFullYear()} LUXURY CAR INDIA. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary transition-colors">
            PRIVACY POLICY
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            PROVENANCE
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            INVESTOR RELATIONS
          </a>
        </div>
      </div>
    </footer>
  );
}
