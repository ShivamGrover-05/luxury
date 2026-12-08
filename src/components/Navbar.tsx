"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Cars", href: "/browse" },
  { label: "Rent a Car", href: "/rent" },
  { label: "Sell Your Car", href: "/sell" },
  { label: "Finance", href: "/finance" },
  { label: "Inspection", href: "/inspection" },
  { label: "Compare", href: "/compare" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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
            ? "py-3 bg-[#2A0C1B]/97 backdrop-blur-xl border-[#FFE0EB]/20 shadow-[0_8px_30px_rgba(20,4,12,0.75)]"
            : "py-3.5 sm:py-4 bg-[#2A0C1B]/88 backdrop-blur-md border-[#FFE0EB]/15 shadow-sm"
        }`}
      >
        <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 flex justify-between items-center gap-2 sm:gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-4 xl:gap-8 min-w-0 shrink-0">
            <a
              href="/"
              className="font-headline-md text-base sm:text-xl lg:text-2xl bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent tracking-[0.12em] font-extrabold cursor-pointer whitespace-nowrap select-none drop-shadow-xs"
            >
              LUXURY CAR INDIA
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 font-label-caps text-[10px] xl:text-[11px] tracking-[0.12em] xl:tracking-[0.16em] font-semibold uppercase">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "text-[#FFE0EB] font-bold border-b-2 border-[#BE2C55] pb-0.5"
                      : "text-[#FFE0EB]/75 hover:text-[#FFE0EB]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1 sm:gap-2">
              <a
                href="/browse"
                aria-label="Search Collection"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#FFE0EB]/80 hover:text-[#FF6B96] hover:bg-[#3B1327] transition-all p-1"
                title="Search Luxury Cars"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </a>
              <a
                href="/browse"
                aria-label="Wishlist"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#FFE0EB]/80 hover:text-[#FF6B96] hover:bg-[#3B1327] transition-all p-1"
                title="Favorite Cars"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </a>
            </div>

            <a href="/sell" className="hidden sm:inline-block">
              <button className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-black tracking-[0.18em] px-4 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-110 hover:shadow-[0_0_24px_rgba(190,44,85,0.55)] transition-all cursor-pointer uppercase whitespace-nowrap shadow-md">
                LIST YOUR CAR
              </button>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 border border-[#FFE0EB]/30 flex items-center justify-center hover:border-[#BE2C55] transition-all bg-[#3B1327] cursor-pointer rounded-full text-[#FFE0EB] shrink-0 active:scale-95"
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

      {/* Full-screen Mobile Drawer Modal */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#2A0C1B] lg:hidden flex flex-col justify-between overflow-y-auto w-full h-[100dvh] animate-fade-in"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Drawer Top Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#FFE0EB]/20 shrink-0 bg-[#341022]">
            <a
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-headline-md text-base sm:text-xl bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent tracking-[0.12em] font-extrabold select-none"
            >
              LUXURY CAR INDIA
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 border border-[#FFE0EB]/30 flex items-center justify-center hover:border-[#BE2C55] transition-all bg-[#3B1327] cursor-pointer rounded-full text-[#FFE0EB] active:scale-95"
              aria-label="Close Navigation Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links Scroll Container */}
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-1 font-label-caps text-xs tracking-[0.18em] font-bold uppercase">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-3.5 px-4 rounded-xl transition-all border-b border-[#FFE0EB]/15 flex items-center justify-between group ${
                    isActive
                      ? "bg-[#BE2C55] text-[#FFE0EB] font-extrabold shadow-md"
                      : "text-[#FFE0EB]/85 hover:text-[#FFE0EB] active:bg-[#3B1327]"
                  }`}
                >
                  <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                  <span className="text-[#FFE0EB] text-sm font-black">→</span>
                </a>
              );
            })}
          </div>

          {/* Drawer Bottom Action Cluster */}
          <div className="p-5 border-t border-[#FFE0EB]/20 bg-[#341022] space-y-3 shrink-0">
            <a href="/sell" onClick={() => setIsMobileMenuOpen(false)} className="block w-full">
              <button className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-bold tracking-[0.2em] py-4 rounded-xl uppercase shadow-[0_0_25px_rgba(190,44,85,0.45)] cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all">
                LIST YOUR LUXURY CAR
              </button>
            </a>

            <div className="flex items-center justify-around pt-2 text-[#FFE0EB]">
              <a
                href="/browse"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex flex-col items-center gap-1 text-[10px] font-label-caps hover:text-[#FF6B96] transition-colors p-2"
              >
                <span className="material-symbols-outlined text-xl">search</span>
                <span>Search</span>
              </a>
              <a
                href="/browse"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex flex-col items-center gap-1 text-[10px] font-label-caps hover:text-[#FF6B96] transition-colors p-2"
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
