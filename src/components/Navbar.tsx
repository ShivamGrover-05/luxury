"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 border-b ${
          isScrolled
            ? "py-3 bg-[#070707]/90 backdrop-blur-xl border-primary/15 shadow-[0_4px_25px_rgba(0,0,0,0.9)]"
            : "py-4 sm:py-5 bg-gradient-to-b from-black/80 via-black/40 to-transparent border-transparent"
        }`}
      >
        <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 flex justify-between items-center gap-2 sm:gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-4 xl:gap-8 min-w-0 shrink-0">
            <a
              href="/"
              className="font-headline-md text-base sm:text-xl lg:text-2xl text-gold-gradient tracking-[0.12em] font-extrabold cursor-pointer whitespace-nowrap select-none drop-shadow-sm"
            >
              LUXURY CAR INDIA
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 font-label-caps text-[10px] xl:text-[11px] tracking-[0.12em] xl:tracking-[0.16em] font-semibold uppercase">
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/">
              Home
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/browse">
              Browse Cars
            </a>
            <a className="text-primary hover:brightness-125 transition-colors duration-200 whitespace-nowrap font-bold" href="/rent">
              Rent a Car
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/sell">
              Sell Your Car
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/finance">
              Finance
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/inspection">
              Inspection
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/compare">
              Compare
            </a>
            <a className="text-on-surface/80 hover:text-primary transition-colors duration-200 whitespace-nowrap" href="/contact">
              Contact
            </a>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1 sm:gap-2">
              <a
                href="/browse"
                aria-label="Search Collection"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-[#DFBA73] hover:bg-white/5 transition-all p-1"
                title="Search Luxury Cars"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </a>
              <a
                href="/browse"
                aria-label="Wishlist"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-[#DFBA73] hover:bg-white/5 transition-all p-1"
                title="Favorite Cars"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </a>
            </div>

            <a href="/sell" className="hidden sm:inline-block">
              <button className="bg-gradient-to-r from-[#DFBA73] via-[#FFF3B0] to-[#C29339] text-black font-label-caps text-[10px] font-bold tracking-[0.18em] px-4 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-110 hover:shadow-[0_0_18px_rgba(212,175,55,0.35)] transition-all cursor-pointer uppercase whitespace-nowrap">
                LIST YOUR CAR
              </button>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 border border-primary/30 flex items-center justify-center hover:border-primary transition-all bg-white/[0.03] cursor-pointer rounded-full text-primary shrink-0 active:scale-95"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen Mobile Drawer Modal — rendered as a root sibling to prevent backdrop-blur containing block trapping */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#070707] lg:hidden flex flex-col justify-between overflow-y-auto w-full h-[100dvh] animate-fade-in"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Drawer Top Header (Pinned at top of drawer) */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-primary/20 shrink-0 bg-[#0d0d0d]">
            <a
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-headline-md text-base sm:text-xl text-gold-gradient tracking-[0.12em] font-extrabold select-none"
            >
              LUXURY CAR INDIA
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 border border-primary/40 flex items-center justify-center hover:border-primary transition-all bg-white/[0.04] cursor-pointer rounded-full text-primary active:scale-95"
              aria-label="Close Navigation Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links Scroll Container */}
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-1 font-label-caps text-xs tracking-[0.18em] font-bold uppercase">
            {[
              { label: "Home", href: "/" },
              { label: "Browse Cars", href: "/browse" },
              { label: "Rent a Luxury Car", href: "/rent" },
              { label: "Sell Your Car", href: "/sell" },
              { label: "Finance", href: "/finance" },
              { label: "Inspection", href: "/inspection" },
              { label: "Compare", href: "/compare" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 hover:text-primary active:bg-primary/10 py-3.5 px-4 rounded-xl transition-all border-b border-white/5 flex items-center justify-between group"
              >
                <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                <span className="text-primary text-sm font-black">→</span>
              </a>
            ))}
          </div>

          {/* Drawer Bottom Action Cluster */}
          <div className="p-5 border-t border-primary/20 bg-[#0a0a0a] space-y-3 shrink-0">
            <a href="/sell" onClick={() => setIsMobileMenuOpen(false)} className="block w-full">
              <button className="w-full bg-gradient-to-r from-[#DFBA73] via-[#FFF3B0] to-[#C29339] text-black font-label-caps text-xs font-bold tracking-[0.2em] py-4 rounded-xl uppercase shadow-lg cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all">
                LIST YOUR LUXURY CAR
              </button>
            </a>

            <div className="flex items-center justify-around pt-2 text-white/70">
              <a
                href="/browse"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex flex-col items-center gap-1 text-[10px] font-label-caps hover:text-primary transition-colors p-2"
              >
                <span className="material-symbols-outlined text-xl">search</span>
                <span>Search</span>
              </a>
              <a
                href="/browse"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex flex-col items-center gap-1 text-[10px] font-label-caps hover:text-primary transition-colors p-2"
              >
                <span className="material-symbols-outlined text-xl">favorite</span>
                <span>Wishlist</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
