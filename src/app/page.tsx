import React from "react";
import Navbar from "@/components/Navbar";
import AIChat from "@/components/AIChat";
import FilterSection from "@/components/FilterSection";
import FeaturedCars from "@/components/FeaturedCars";
import WhyChooseUs from "@/components/WhyChooseUs";
import Journey from "@/components/Journey";
import Brands from "@/components/Brands";
import Footer from "@/components/Footer";
import ScrollFrameHero from "@/components/ScrollFrameHero";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-on-background relative">
      {/* Navigation Header */}
      <Navbar />

      {/* Cinematic Scroll-Controlled Frame-by-Frame Hero Section */}
      <ScrollFrameHero />

      {/* Search Filter Panel directly below Hero */}
      <section className="relative z-20 -mt-10 md:-mt-14 max-w-container-max mx-auto px-margin-desktop mb-12">
        <FilterSection />
      </section>

      {/* Curated Listings Section */}
      <FeaturedCars />

      {/* Service Highlights Section */}
      <WhyChooseUs />

      {/* Acquisition Process Section */}
      <Journey />

      {/* Grayscale Brand Partners Section */}
      <Brands />

      {/* CTA section */}
      <section className="py-section-gap bg-[#2A0C1B] transition-all duration-1000 ease-out">
        <div className="max-w-container-max mx-auto px-margin-desktop bg-[#FFE0EB] p-margin-desktop relative overflow-hidden rounded-3xl border border-[#BE2C55]/30 shadow-[0_20px_50px_rgba(14,2,8,0.65)]">
          <div className="relative z-10 py-8 text-left flex flex-col items-start max-w-3xl lg:w-2/3 animate-fade-in">
            <h2 className="font-headline-lg text-headline-lg text-[#2A0C1B] font-serif mb-6">
              Ready To Buy Your Dream Car?
            </h2>
            <p className="font-body-lg text-[#5C233A] mb-10 text-base leading-relaxed">
              Join the exclusive club of owners who demand transparency and excellence in luxury mobility with Luxury Car India.
            </p>
            <a href="/browse">
              <button className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-110 font-label-caps text-label-caps px-14 py-5 rounded-full transition-all font-bold text-xs tracking-widest cursor-pointer shadow-[0_6px_25px_rgba(190,44,85,0.4)] hover:shadow-[0_8px_32px_rgba(190,44,85,0.65)] uppercase">
                BROWSE COLLECTION
              </button>
            </a>
          </div>
          <div className="absolute -right-20 top-0 h-full w-1/3 opacity-20 hidden lg:block pointer-events-none">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80')",
              }}
            />
          </div>
        </div>
      </section>

      {/* Floating AI Concierge */}
      <AIChat />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

