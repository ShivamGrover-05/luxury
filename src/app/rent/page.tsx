"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface RentalVehicle {
  id: string;
  name: string;
  brand: string;
  category: string;
  daily_rate: string;
  weekly_rate?: string;
  security_deposit?: string;
  image_url: string;
  description: string;
  status: string;
}

const DEFAULT_RENTAL_FLEET: RentalVehicle[] = [
  {
    id: "rent-1",
    name: "Rolls Royce Ghost Extended",
    brand: "Rolls Royce",
    category: "Ultra Luxury Saloon",
    daily_rate: "₹1,50,000 / Day",
    weekly_rate: "₹8,50,000 / Week",
    security_deposit: "₹3,00,000",
    image_url: "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=1200&q=80",
    description: "Chauffeur-driven flagship luxury with Starlight Headliner and bespoke rear VIP suite.",
    status: "Available",
  },
  {
    id: "rent-2",
    name: "Lamborghini Huracan EVO Spyder",
    brand: "Lamborghini",
    category: "Supercar",
    daily_rate: "₹1,25,000 / Day",
    weekly_rate: "₹7,00,000 / Week",
    security_deposit: "₹2,50,000",
    image_url: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
    description: "Naturally aspirated 640 HP V10. Available for VIP hire, wedding entries, and media shoots.",
    status: "Available",
  },
  {
    id: "rent-3",
    name: "Porsche 911 Carrera S Cabriolet",
    brand: "Porsche",
    category: "Sports Coupe",
    daily_rate: "₹85,000 / Day",
    weekly_rate: "₹4,90,000 / Week",
    security_deposit: "₹1,50,000",
    image_url: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    description: "Iconic German engineering, twin-turbo Flat-6 with switchable active sports exhaust.",
    status: "Available",
  },
  {
    id: "rent-4",
    name: "Mercedes-Maybach S-Class S680",
    brand: "Mercedes-Benz",
    category: "Presidential Saloon",
    daily_rate: "₹95,000 / Day",
    weekly_rate: "₹5,50,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    description: "V12 biturbo executive lounge on wheels with reclining massaging seats and Champagne cooler.",
    status: "Available",
  },
  {
    id: "rent-5",
    name: "Bentley Continental GT Mulliner",
    brand: "Bentley",
    category: "Grand Tourer",
    daily_rate: "₹1,10,000 / Day",
    weekly_rate: "₹6,20,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    description: "Handcrafted 6.0L W12 British tourer with diamond-quilted bespoke interior and rotating display.",
    status: "Available",
  },
  {
    id: "rent-6",
    name: "Land Rover Defender 110 V8",
    brand: "Land Rover",
    category: "Luxury Escort SUV",
    daily_rate: "₹55,000 / Day",
    weekly_rate: "₹3,20,000 / Week",
    security_deposit: "₹1,00,000",
    image_url: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
    description: "High-security VIP convoy vehicle with air suspension, Terrain Response 2 and 525 HP V8.",
    status: "Available",
  },
];

export default function RentPage() {
  const [fleet, setFleet] = useState<RentalVehicle[]>(DEFAULT_RENTAL_FLEET);
  const [selectedCar, setSelectedCar] = useState<string>("Rolls Royce Ghost Extended");
  const [selectedDuration, setSelectedDuration] = useState<string>("1 Day");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [startDate, setStartDate] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetch("/api/rentals")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.rentals && data.rentals.length > 0) {
          setFleet(data.rentals);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg("Please provide your name, phone number, and email.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_type: "rent_a_car",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          car_name: selectedCar,
          rental_duration: selectedDuration,
          start_date: startDate || new Date().toISOString().split("T")[0],
          city,
          notes: notes.trim(),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.error || "Failed to submit request.");
      }
    } catch {
      setErrorMsg("Connection issue. Please retry or contact directly via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col justify-between selection:bg-primary selection:text-black">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20 px-4 sm:px-6 max-w-container-max mx-auto w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 sm:mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-label-caps text-[10px] sm:text-xs font-bold tracking-widest uppercase">
            <span>✦</span>
            <span>EXECUTIVE &amp; SUPERCAR RENTAL FLEET</span>
          </div>
          <h1 className="font-headline-md text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-gradient uppercase leading-tight">
            Rent a Luxury Car
          </h1>
          <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto leading-relaxed">
            Experience the pinnacle of automotive prestige. Chauffeur-driven executive VIP limousines, self-drive supercars, weddings, and airport transfers across India.
          </p>
        </div>

        {/* 2-Column: Fleet Cards (Left) + Quick Booking Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: Fleet Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="font-headline-md text-lg sm:text-xl font-bold text-on-surface">
                Featured Rental Fleet ({fleet.length} Vehicles)
              </h2>
              <span className="text-xs text-primary font-label-caps font-bold tracking-wider uppercase">
                Pan-India Availability
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {fleet.map((car) => (
                <div
                  key={car.id}
                  onClick={() => setSelectedCar(car.name)}
                  className={`bg-[#0e0e0e] rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer p-4 space-y-3.5 shadow-xl group ${
                    selectedCar === car.name
                      ? "border-primary shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-primary"
                      : "border-white/10 hover:border-primary/40"
                  }`}
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black border border-white/10">
                    <img
                      src={car.image_url}
                      alt={car.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[9px] font-label-caps font-bold text-primary border border-primary/20">
                      {car.category}
                    </div>
                    {selectedCar === car.name && (
                      <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-primary text-black flex items-center justify-center text-xs font-bold shadow-lg">
                        ✓
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="font-label-caps text-[9px] tracking-widest text-primary/80 font-bold uppercase block">
                      {car.brand}
                    </span>
                    <h3 className="font-headline-md text-sm sm:text-base font-bold text-white mt-0.5 truncate">
                      {car.name}
                    </h3>
                  </div>

                  <p className="text-[11px] text-white/50 line-clamp-2 leading-relaxed">
                    {car.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-white/40 block font-label-caps uppercase">DAILY TARIFF</span>
                      <span className="text-sm font-bold text-primary">{car.daily_rate}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCar(car.name)}
                      className={`px-3 py-1.5 rounded-xl font-label-caps text-[10px] font-bold tracking-wider uppercase transition-colors ${
                        selectedCar === car.name
                          ? "bg-primary text-black"
                          : "bg-white/5 text-white/70 hover:text-white"
                      }`}
                    >
                      {selectedCar === car.name ? "Selected" : "Select"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Instant Booking Form (Triggers Lead Directly to Super Admin) */}
          <div className="lg:col-span-5 sticky top-28 bg-[#0d0d0d] border border-primary/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="border-b border-white/10 pb-5 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xs">✦</span>
                <span className="font-label-caps text-[10px] tracking-[0.2em] text-primary uppercase font-bold">
                  INSTANT RENTAL RESERVATION
                </span>
              </div>
              <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-white mt-1">
                Book Your Luxury Drive
              </h2>
              <p className="text-xs text-white/50 mt-1">
                Fill your details below. Your lead is instantly dispatched to our Super Admin &amp; concierge dispatch team.
              </p>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-5 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 text-primary text-3xl flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                  ✓
                </div>
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-gold-gradient uppercase">
                    Rental Request Received!
                  </h3>
                  <p className="text-xs text-white/70 mt-2 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>. Your rental request for <strong>{selectedCar}</strong> has been logged in our Super Admin system. A confirmation email has been dispatched.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-white/60 space-y-1">
                  <div><strong>Selected Car:</strong> {selectedCar}</div>
                  <div><strong>Duration:</strong> {selectedDuration}</div>
                  <div><strong>City:</strong> {city}</div>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/919820000000?text=${encodeURIComponent(
                      `Hello Luxury Car India, I just submitted a rental request for ${selectedCar} in ${city} for ${selectedDuration}. Name: ${name}, Phone: ${phone}.`
                    )}`}
                    target="_blank"
                    className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-label-caps text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2"
                  >
                    <span>💬 Direct WhatsApp Priority Desk</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-white/50 hover:text-white underline pt-1"
                  >
                    Submit Another Booking
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium text-center">
                    {errorMsg}
                  </div>
                )}

                {/* Selected Car Display */}
                <div>
                  <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                    Selected Luxury Vehicle *
                  </label>
                  <select
                    value={selectedCar}
                    onChange={(e) => setSelectedCar(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary font-bold"
                  >
                    {fleet.map((c) => (
                      <option key={c.id} value={c.name} className="bg-[#111] text-white">
                        {c.name} ({c.daily_rate})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Singhania"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary placeholder:text-white/20"
                  />
                </div>

                {/* Email (Gmail) & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                      Gmail / Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vikram@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary placeholder:text-white/20"
                    />
                  </div>

                  <div>
                    <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 00000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary placeholder:text-white/20"
                    />
                  </div>
                </div>

                {/* Duration & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                      Rental Duration
                    </label>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary"
                    >
                      <option value="1 Day">1 Day (24 Hours)</option>
                      <option value="Weekend (3 Days)">Weekend (3 Days)</option>
                      <option value="1 Week (7 Days)">1 Week (7 Days)</option>
                      <option value="1 Month">Monthly Retainer</option>
                      <option value="Wedding / Event">Wedding / VIP Event</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                      Delivery City
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary"
                    >
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Goa">Goa</option>
                      <option value="Jaipur">Jaipur</option>
                      <option value="Pan-India Custom">Other / Pan-India</option>
                    </select>
                  </div>
                </div>

                {/* Start Date */}
                <div>
                  <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                    Desired Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block font-label-caps text-[10px] tracking-widest text-primary/80 uppercase font-semibold mb-1.5">
                    Special Requirements (Chauffeur, Airport VIP, Escort)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Uniformed English-speaking chauffeur needed, airport pickup at Terminal 2..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-primary placeholder:text-white/20 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#DFBA73] via-[#FFF3B0] to-[#C29339] text-black font-label-caps text-xs font-bold tracking-[0.2em] uppercase hover:brightness-110 transition-all cursor-pointer shadow-[0_4px_25px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>DISPATCHING LEAD TO SUPER ADMIN...</span>
                      </>
                    ) : (
                      <>
                        <span>RESERVE &amp; SEND LEAD NOW</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-white/40 text-center pt-1">
                  🔒 Zero-Spam Guarantee • Official Luxury Car India Direct Dispatch
                </p>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
