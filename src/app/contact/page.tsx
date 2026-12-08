"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("general");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && phone) {
      setSubmitted(false);
      setTimeout(() => {
        setSubmitted(true);
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] relative">
      <Navbar />

      <main className="pt-32 pb-24 max-w-container-max mx-auto px-margin-desktop space-y-16">
        
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="font-label-caps text-xs tracking-[0.25em] font-bold text-[#F3C4D5] block uppercase">
            CONCIERGE &amp; SUPPORT
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-[0.03em] uppercase bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent">
            CONTACT LUXURY CAR INDIA
          </h1>
          <p className="text-xs md:text-sm text-[#D99BB2] font-medium tracking-wide max-w-xl mx-auto">
            Connect with our private lounge concierge team for enquiries, listings, inspections or finance support.
          </p>
        </div>

        {/* Contact info grid & form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left details info cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 space-y-6 shadow-xl">
              <span className="font-label-caps text-[10px] tracking-widest font-bold text-[#F3C4D5] block uppercase">
                DIRECT CHANNELS
              </span>
              
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-[#210915] border border-[#FFE0EB]/25 flex items-center justify-center text-[#FF6B96] shrink-0">
                    <span className="material-symbols-outlined text-sm">call</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#D99BB2] font-bold block uppercase tracking-wider mb-1">CONCIERGE HOTLINE</span>
                    <a href="tel:+919999299648" className="text-sm font-bold text-[#FFE0EB] hover:text-[#F3C4D5] transition-colors">+91 99992 99648</a>
                    <span className="text-[9px] text-[#D99BB2]/80 block mt-0.5 font-medium">Monday – Sunday, 10:00 AM – 8:00 PM</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-[#210915] border border-[#FFE0EB]/25 flex items-center justify-center text-[#FF6B96] shrink-0">
                    <span className="material-symbols-outlined text-sm">mail</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#D99BB2] font-bold block uppercase tracking-wider mb-1">EMAIL SUPPORT</span>
                    <a href="mailto:contact@luxurycarindia.com" className="text-sm font-bold text-[#FFE0EB] hover:text-[#F3C4D5] transition-colors">contact@luxurycarindia.com</a>
                    <span className="text-[9px] text-[#D99BB2]/80 block mt-0.5 font-medium">Typically responds within 2 hours</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-[#210915] border border-[#FFE0EB]/25 flex items-center justify-center text-[#FF6B96] shrink-0">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#D99BB2] font-bold block uppercase tracking-wider mb-1">PRIVATE SHOWROOM</span>
                    <span className="text-sm font-bold text-[#FFE0EB] block leading-relaxed">Luxury Car India Lounge, Sector 48, Gurgaon, Haryana, 122018</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business status note card */}
            <div className="border border-[#FFE0EB]/20 bg-[#341022] rounded-2xl p-6 space-y-2">
              <span className="font-label-caps text-[9px] tracking-widest font-bold text-[#F3C4D5] block">LCI LOUNGE NOTES</span>
              <p className="text-[11px] text-[#D99BB2] font-medium leading-relaxed">
                Prior booking is recommended for in-person luxury lounge walkthroughs or vehicle collection assessments. Click book test drive under catalog items to coordinate logistics.
              </p>
            </div>
          </div>

          {/* Right form card */}
          <div className="lg:col-span-7 bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#210915] border border-[#FFE0EB]/50 flex items-center justify-center mx-auto text-3xl text-[#FFE0EB] font-bold shadow-xs">✓</div>
                <h3 className="font-headline-md text-2xl text-[#FFE0EB] font-bold">MESSAGE RECEIVED</h3>
                <p className="text-xs text-[#D99BB2] max-w-sm mx-auto leading-relaxed">
                  Thank you. Your message has been successfully logged with our private concierge team.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-105 font-label-caps text-[10px] font-bold tracking-widest px-8 py-3.5 rounded-xl transition-all cursor-pointer shadow-md"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-bold">
                  <div className="flex flex-col gap-2">
                    <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">FULL NAME</span>
                    <input
                      required
                      type="text"
                      placeholder="Enter full name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">PHONE NUMBER</span>
                    <input
                      required
                      type="tel"
                      placeholder="Enter mobile number"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">EMAIL ADDRESS</span>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">TOPIC OF INQUIRY</span>
                    <select
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      className="bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] cursor-pointer"
                    >
                      <option value="general" className="bg-[#3B1327] text-[#FFE0EB]">General Enquiry</option>
                      <option value="buy" className="bg-[#3B1327] text-[#FFE0EB]">Buying a Vehicle</option>
                      <option value="sell" className="bg-[#3B1327] text-[#FFE0EB]">Selling my Vehicle</option>
                      <option value="inspection" className="bg-[#3B1327] text-[#FFE0EB]">250+ Point Inspection</option>
                      <option value="finance" className="bg-[#3B1327] text-[#FFE0EB]">Finance Assistance</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-xs font-bold">
                  <span className="font-label-caps text-[9px] tracking-wider text-[#F3C4D5]">MESSAGE</span>
                  <textarea
                    required
                    placeholder="Describe how our luxury concierge specialists can assist you..."
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    className="bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-4 py-3 text-xs text-[#FFE0EB] outline-none focus:border-[#BE2C55] placeholder:text-[#D99BB2]/50 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-105 font-label-caps text-xs font-bold tracking-widest py-4 rounded-xl transition-all cursor-pointer uppercase shadow-md hover:shadow-[0_4px_22px_rgba(190,44,85,0.45)]"
                >
                  SUBMIT INQUIRY
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Integrated map section */}
        <section className="space-y-6">
          <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block">LOCATION MAP</span>
          <div className="w-full h-[450px] bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl overflow-hidden shadow-xl relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56098.46333852175!2d76.90521004863281!3d28.505015300000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1700323109fb%3A0xc48f20f8db991bb6!2sLuxury%20Car%20India!5e0!3m2!1sen!2sin!4v1787213632920!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
