"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getStoredCars, CarListing } from "@/lib/carInventoryStorage";

interface Car {
  id: string;
  brand: string;
  name: string;
  variant: string;
  year: number;
  kms: string;
  kmValue: number;
  fuel: string;
  transmission: string;
  price: string;
  priceValue: number; // in Lakhs
  location: string;
  imageUrl: string;
  verified: boolean;
  isNew?: boolean;
  timeAdded?: string;
  description?: string;
}

const CARS_DATABASE: Car[] = [
  {
    id: "car-1",
    brand: "BMW",
    name: "BMW X5 xDrive40i",
    variant: "M Sport",
    year: 2023,
    kms: "18,400 KM",
    kmValue: 18400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹78.50 Lakh",
    priceValue: 78.5,
    location: "Gurgaon, Haryana",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: true,
    timeAdded: "Listed 2 hours ago"
  },
  {
    id: "car-2",
    brand: "Porsche",
    name: "Porsche 911 Carrera S",
    variant: "PDK Coupe",
    year: 2022,
    kms: "5,400 KM",
    kmValue: 5400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹1.65 Crore",
    priceValue: 165.0,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: true,
    timeAdded: "Listed 4 hours ago"
  },
  {
    id: "car-3",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz E-Class E350d",
    variant: "Elite Expression",
    year: 2021,
    kms: "24,000 KM",
    kmValue: 24000,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹68.00 Lakh",
    priceValue: 68.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 1 day ago"
  },
  {
    id: "car-4",
    brand: "Audi",
    name: "Audi Q7 55 TFSI",
    variant: "Technology Pack",
    year: 2022,
    kms: "12,500 KM",
    kmValue: 12500,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹74.00 Lakh",
    priceValue: 74.0,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: true,
    timeAdded: "Listed 6 hours ago"
  },
  {
    id: "car-5",
    brand: "Land Rover",
    name: "Land Rover Defender 110",
    variant: "HSE Luxury",
    year: 2023,
    kms: "8,900 KM",
    kmValue: 8900,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹1.25 Crore",
    priceValue: 125.0,
    location: "Hyderabad, Telangana",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 3 days ago"
  },
  {
    id: "car-6",
    brand: "Volvo",
    name: "Volvo XC90 B6",
    variant: "Inscription",
    year: 2022,
    kms: "19,200 KM",
    kmValue: 19200,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹82.00 Lakh",
    priceValue: 82.0,
    location: "Chennai, Tamil Nadu",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 5 days ago"
  },
  {
    id: "car-7",
    brand: "Jaguar",
    name: "Jaguar F-Type R-Dynamic",
    variant: "Supercharged",
    year: 2021,
    kms: "14,000 KM",
    kmValue: 14000,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹92.00 Lakh",
    priceValue: 92.0,
    location: "Pune, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1574617977102-ad9159723fba?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 2 days ago"
  },
  {
    id: "car-8",
    brand: "Lexus",
    name: "Lexus RX 450h",
    variant: "Executive Hybrid",
    year: 2022,
    kms: "22,000 KM",
    kmValue: 22000,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹88.00 Lakh",
    priceValue: 88.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 4 days ago"
  },
  {
    id: "car-9",
    brand: "Audi",
    name: "Audi A6 45 TFSI",
    variant: "Premium Plus",
    year: 2020,
    kms: "32,400 KM",
    kmValue: 32400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹42.50 Lakh",
    priceValue: 42.5,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 1 week ago"
  },
  {
    id: "car-10",
    brand: "BMW",
    name: "BMW 3 Series 330i",
    variant: "M Sport Edition",
    year: 2021,
    kms: "28,100 KM",
    kmValue: 28100,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹38.90 Lakh",
    priceValue: 38.9,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 1 week ago"
  },
  {
    id: "car-11",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz GLA 200d",
    variant: "Progressive Line",
    year: 2021,
    kms: "29,500 KM",
    kmValue: 29500,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹34.00 Lakh",
    priceValue: 34.0,
    location: "Chennai, Tamil Nadu",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 2 weeks ago"
  },
  {
    id: "car-12",
    brand: "Volvo",
    name: "Volvo S90 D4",
    variant: "Inscription",
    year: 2019,
    kms: "48,000 KM",
    kmValue: 48000,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹24.80 Lakh",
    priceValue: 24.8,
    location: "Pune, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    verified: true,
    isNew: false,
    timeAdded: "Listed 3 weeks ago"
  }
];

const BRANDS_LIST = ["All Cars", "BMW", "Mercedes-Benz", "Audi", "Porsche", "Land Rover", "Jaguar", "Lexus", "Volvo"];
const LOCATIONS_LIST = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Pune"];
const FUEL_TYPES = ["Petrol", "Diesel", "Hybrid", "Electric"];
const BODY_TYPES = ["SUV", "Sedan", "Coupe", "Convertible", "Hatchback"];
const YEARS_LIST = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019"];

export default function BrowseCars() {
  const [carsList, setCarsList] = useState<Car[]>(CARS_DATABASE);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrandChip, setSelectedBrandChip] = useState("All Cars");

  useEffect(() => {
    const stored = getStoredCars();
    if (stored && stored.length > 0) {
      setCarsList(stored as any);
    }

    const handleSync = () => {
      const updated = getStoredCars();
      if (updated && updated.length > 0) {
        setCarsList(updated as any);
      }
    };
    window.addEventListener("lci_inventory_updated", handleSync);
    return () => window.removeEventListener("lci_inventory_updated", handleSync);
  }, []);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [customMin, setCustomMin] = useState("");
  const [customMax, setCustomMax] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedBody, setSelectedBody] = useState<string[]>([]);
  const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
  const [selectedTrans, setSelectedTrans] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);
  const [selectedKms, setSelectedKms] = useState<string>("");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedVerifications, setSelectedVerifications] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Recommended");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Feature states
  const [compareList, setCompareList] = useState<Car[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [aiSearchVal, setAiSearchVal] = useState("");
  const [sidebarCollapses, setSidebarCollapses] = useState({
    price: true,
    brand: true,
    body: true,
    fuel: true,
    transmission: true,
    year: true,
    kms: true,
    location: true,
    verification: true
  });

  const toggleCollapse = (section: keyof typeof sidebarCollapses) => {
    setSidebarCollapses(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const activeFiltersCount =
    (selectedBrandChip !== "All Cars" ? 1 : 0) +
    selectedPriceRanges.length +
    (customMin || customMax ? 1 : 0) +
    selectedBrands.length +
    selectedBody.length +
    selectedFuel.length +
    selectedTrans.length +
    selectedYears.length +
    (selectedKms ? 1 : 0) +
    selectedLocations.length +
    selectedVerifications.length;

  const handleClearFilters = () => {
    setSelectedBrandChip("All Cars");
    setSelectedPriceRanges([]);
    setCustomMin("");
    setCustomMax("");
    setSelectedBrands([]);
    setSelectedBody([]);
    setSelectedFuel([]);
    setSelectedTrans([]);
    setSelectedYears([]);
    setSelectedKms("");
    setSelectedLocations([]);
    setSelectedVerifications([]);
    setSearchQuery("");
  };

  const handleWishlistToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleCompareToggle = (car: Car, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompareList(prev => {
      const exists = prev.find(c => c.id === car.id);
      if (exists) {
        return prev.filter(c => c.id !== car.id);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 cars at a time.");
        return prev;
      }
      return [...prev, car];
    });
  };

  const handleAISearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiSearchVal.trim()) return;
    
    // Parse query constraints mock-up
    const query = aiSearchVal.toLowerCase();
    
    if (query.includes("bmw")) {
      setSelectedBrandChip("BMW");
    } else if (query.includes("mercedes") || query.includes("gle")) {
      setSelectedBrandChip("Mercedes-Benz");
    } else if (query.includes("audi")) {
      setSelectedBrandChip("Audi");
    } else if (query.includes("porsche") || query.includes("911")) {
      setSelectedBrandChip("Porsche");
    }

    if (query.includes("suv")) {
      setSelectedBody(["SUV"]);
    } else if (query.includes("sedan")) {
      setSelectedBody(["Sedan"]);
    }

    if (query.includes("under 80") || query.includes("80l") || query.includes("80 lakh")) {
      setCustomMax("80");
    } else if (query.includes("under 50") || query.includes("50l") || query.includes("50 lakh")) {
      setCustomMax("50");
    }

    alert(`AI Concierge processed search: "${aiSearchVal}"`);
  };

  // Filter Pipeline logic
  const filteredCars = carsList.filter(car => {
    // Search query matches
    if (searchQuery.trim()) {
      const match = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    car.variant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    car.brand.toLowerCase().includes(searchQuery.toLowerCase());
      if (!match) return false;
    }

    // Top Brand Chip filter
    if (selectedBrandChip !== "All Cars" && car.brand !== selectedBrandChip) {
      return false;
    }

    // Sidebar price filter
    if (selectedPriceRanges.length > 0) {
      let matchRange = false;
      if (selectedPriceRanges.includes("under25") && car.priceValue < 25) matchRange = true;
      if (selectedPriceRanges.includes("25to50") && car.priceValue >= 25 && car.priceValue <= 50) matchRange = true;
      if (selectedPriceRanges.includes("50to100") && car.priceValue >= 50 && car.priceValue <= 100) matchRange = true;
      if (selectedPriceRanges.includes("over100") && car.priceValue > 100) matchRange = true;
      if (!matchRange) return false;
    }

    // Custom price bounds
    if (customMin && car.priceValue < parseFloat(customMin)) return false;
    if (customMax && car.priceValue > parseFloat(customMax)) return false;

    // Brand checkbox filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) return false;

    // Body type filter
    if (selectedBody.length > 0 && !selectedBody.includes(car.fuel)) {
      // note: using body type matching
      const bodyMap: { [key: string]: string } = {
        "car-1": "SUV", "car-2": "Coupe", "car-3": "Sedan", "car-4": "SUV",
        "car-5": "SUV", "car-6": "SUV", "car-7": "Coupe", "car-8": "SUV",
        "car-9": "Sedan", "car-10": "Sedan", "car-11": "SUV", "car-12": "Sedan"
      };
      if (!selectedBody.includes(bodyMap[car.id])) return false;
    }

    // Fuel filter
    if (selectedFuel.length > 0 && !selectedFuel.includes(car.fuel)) return false;

    // Transmission filter
    if (selectedTrans.length > 0 && !selectedTrans.includes(car.transmission)) return false;

    // Year filter
    if (selectedYears.length > 0 && !selectedYears.includes(car.year.toString())) return false;

    // Kms filter
    if (selectedKms) {
      if (selectedKms === "under10" && car.kmValue >= 10000) return false;
      if (selectedKms === "under30" && car.kmValue >= 30000) return false;
      if (selectedKms === "under50" && car.kmValue >= 50000) return false;
      if (selectedKms === "over50" && car.kmValue < 50000) return false;
    }

    // Location filter
    if (selectedLocations.length > 0) {
      const matchLoc = selectedLocations.some(loc => car.location.includes(loc));
      if (!matchLoc) return false;
    }

    return true;
  });

  // Sorting Pipeline logic
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === "Price: Low to High") return a.priceValue - b.priceValue;
    if (sortBy === "Price: High to Low") return b.priceValue - a.priceValue;
    if (sortBy === "KM: Low to High") return a.kmValue - b.kmValue;
    if (sortBy === "Newest First") return b.year - a.year;
    return 0; // Default: Recommended
  });

  return (
    <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] relative">
      <Navbar />

      {/* Hero Header Fold */}
      <section className="pt-32 pb-16 border-b border-[#FFE0EB]/15 transition-all">
        <div className="max-w-container-max mx-auto px-margin-desktop text-center flex flex-col items-center">
          <span className="font-label-caps text-xs tracking-[0.2em] font-bold text-[#F3C4D5] mb-4 uppercase">
            EXCLUSIVELY CURATED
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-[44px] lg:leading-tight mb-4 font-bold tracking-[0.03em] select-none uppercase bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent">
            EXPLORE VERIFIED LUXURY CARS
          </h1>
          <p className="text-xs md:text-sm text-[#D99BB2] mb-10 max-w-xl font-medium tracking-wide">
            Discover inspected, verified and premium pre-owned cars from trusted owners.
          </p>

          {/* Desktop Search Deck */}
          <div className="hidden lg:flex w-full max-w-2xl relative bg-[#3B1327] border border-[#FFE0EB]/25 rounded-2xl px-5 py-3.5 focus-within:border-[#BE2C55] shadow-lg transition-all items-center gap-3">
            <span className="material-symbols-outlined text-[#F3C4D5] text-xl select-none">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 text-sm text-[#FFE0EB] placeholder:text-[#D99BB2]/60 outline-none w-full p-0 py-0.5 focus:ring-0 font-medium"
              placeholder='Search by brand, model or keyword... (Try "BMW X5", "Mercedes GLE" or "Porsche 911")'
            />
          </div>

          {/* Mobile Search Deck: Search Input + Filter & Sort Button + CTA Button */}
          <div className="flex lg:hidden flex-col w-full max-w-xl px-1">
            <div className="flex items-center gap-2 w-full">
              {/* 1. Search Option (First) */}
              <div className="flex-1 min-w-0 relative bg-[#3B1327] border border-[#FFE0EB]/25 rounded-xl px-3 py-2.5 focus-within:border-[#BE2C55] shadow-xs transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[#F3C4D5] text-lg shrink-0 select-none">search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-0 text-xs text-[#FFE0EB] placeholder:text-[#D99BB2]/60 outline-none w-full p-0 py-0.5 focus:ring-0 font-medium"
                  placeholder="Search brand, model..."
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-[#D99BB2] hover:text-[#FF6B96] shrink-0 p-0.5"
                    aria-label="Clear Search"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                )}
              </div>

              {/* 2. Filter & Sort Button */}
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(true)}
                className="shrink-0 flex items-center gap-1.5 border border-[#FFE0EB]/25 bg-[#3B1327] hover:bg-[#45162D] rounded-xl px-3 py-2.5 transition-all cursor-pointer text-[#FFE0EB] active:scale-95 shadow-xs"
                aria-label="Open Filter and Sort Menu"
              >
                <span className="material-symbols-outlined text-base text-[#FF6B96]">tune</span>
                <span className="font-label-caps text-[10px] font-bold tracking-wider uppercase whitespace-nowrap">
                  Filter &amp; Sort
                </span>
                {activeFiltersCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#BE2C55] text-[#FFE0EB] text-[9px] font-black flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {/* 3. CTA Button */}
              <button
                type="button"
                onClick={() => {
                  const target = document.getElementById("browse-results-deck");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="shrink-0 bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] sm:text-xs font-black tracking-wider px-3.5 py-2.5 rounded-xl uppercase flex items-center justify-center gap-1 hover:brightness-105 active:scale-95 transition-all cursor-pointer shadow-md whitespace-nowrap"
                aria-label="Find Cars"
              >
                <span>SEARCH</span>
                <span className="text-xs">→</span>
              </button>
            </div>
          </div>

          {/* Quick Brand Filter Chips */}
          <div className="flex items-center justify-start lg:justify-center gap-x-3 overflow-x-auto w-full max-w-3xl mt-8 pb-3 scrollbar-none whitespace-nowrap scroll-smooth select-none">
            {BRANDS_LIST.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBrandChip(b)}
                className={`px-5 py-2 rounded-full border text-[10px] font-bold tracking-wider font-label-caps uppercase transition-all duration-300 cursor-pointer shadow-xs ${
                  selectedBrandChip === b
                    ? "bg-[#BE2C55] text-[#FFE0EB] border-transparent shadow-md"
                    : "border-[#FFE0EB]/20 bg-[#3B1327] text-[#F3C4D5] hover:border-[#BE2C55] hover:text-[#FF6B96]"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Browse Panel */}
      <section className="py-16 max-w-container-max mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Desktop Collapsible Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-6 shadow-xl">
            <div className="flex justify-between items-center pb-5 border-b border-[#FFE0EB]/15 mb-6">
              <span className="font-label-caps text-xs tracking-widest font-bold text-[#FFE0EB]">FILTER CARS</span>
              <button
                onClick={handleClearFilters}
                className="text-[9px] font-label-caps tracking-wider text-[#F3C4D5] font-bold hover:text-[#FF6B96] hover:underline cursor-pointer"
              >
                CLEAR ALL
              </button>
            </div>

            <div className="space-y-5">
              {/* PRICE COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("price")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>PRICE RANGE</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.price ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.price && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes("under25")}
                        onChange={(e) => 
                          setSelectedPriceRanges(prev => e.target.checked ? [...prev, "under25"] : prev.filter(r => r !== "under25"))
                        }
                        className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                      />
                      <span>Under ₹25L</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes("25to50")}
                        onChange={(e) => 
                          setSelectedPriceRanges(prev => e.target.checked ? [...prev, "25to50"] : prev.filter(r => r !== "25to50"))
                        }
                        className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                      />
                      <span>₹25L – ₹50L</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes("50to100")}
                        onChange={(e) => 
                          setSelectedPriceRanges(prev => e.target.checked ? [...prev, "50to100"] : prev.filter(r => r !== "50to100"))
                        }
                        className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                      />
                      <span>₹50L – ₹1Cr</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes("over100")}
                        onChange={(e) => 
                          setSelectedPriceRanges(prev => e.target.checked ? [...prev, "over100"] : prev.filter(r => r !== "over100"))
                        }
                        className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                      />
                      <span>₹1Cr+</span>
                    </label>

                    {/* Custom Range */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <input
                        type="number"
                        value={customMin}
                        onChange={(e) => setCustomMin(e.target.value)}
                        placeholder="Min (Lakh)"
                        className="bg-[#210915] border border-[#FFE0EB]/20 rounded px-2 py-1.5 text-[10px] outline-none text-[#FFE0EB] placeholder:text-[#D99BB2]/50 focus:border-[#BE2C55]"
                      />
                      <input
                        type="number"
                        value={customMax}
                        onChange={(e) => setCustomMax(e.target.value)}
                        placeholder="Max (Lakh)"
                        className="bg-[#210915] border border-[#FFE0EB]/20 rounded px-2 py-1.5 text-[10px] outline-none text-[#FFE0EB] placeholder:text-[#D99BB2]/50 focus:border-[#BE2C55]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* BRAND COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("brand")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>BRAND</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.brand ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.brand && (
                  <div className="mt-4 space-y-2.5 max-h-[160px] overflow-y-auto pr-1 chat-container-scrollbar animate-fade-in font-medium text-xs text-on-surface/80">
                    {BRANDS_LIST.slice(1).map(br => (
                      <label key={br} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(br)}
                          onChange={(e) => 
                            setSelectedBrands(prev => e.target.checked ? [...prev, br] : prev.filter(item => item !== br))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{br}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* BODY TYPE COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("body")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>BODY TYPE</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.body ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.body && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    {BODY_TYPES.map(bd => (
                      <label key={bd} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBody.includes(bd)}
                          onChange={(e) => 
                            setSelectedBody(prev => e.target.checked ? [...prev, bd] : prev.filter(item => item !== bd))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{bd}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* FUEL TYPE COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("fuel")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>FUEL TYPE</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.fuel ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.fuel && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    {FUEL_TYPES.map(fl => (
                      <label key={fl} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFuel.includes(fl)}
                          onChange={(e) => 
                            setSelectedFuel(prev => e.target.checked ? [...prev, fl] : prev.filter(item => item !== fl))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{fl}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* TRANSMISSION COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("transmission")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>TRANSMISSION</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.transmission ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.transmission && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    {["Automatic", "Manual"].map(tr => (
                      <label key={tr} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTrans.includes(tr)}
                          onChange={(e) => 
                            setSelectedTrans(prev => e.target.checked ? [...prev, tr] : prev.filter(item => item !== tr))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{tr}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* YEAR COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("year")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>YEAR</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.year ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.year && (
                  <div className="mt-4 space-y-2.5 max-h-[160px] overflow-y-auto pr-1 chat-container-scrollbar animate-fade-in font-medium text-xs text-on-surface/80">
                    {YEARS_LIST.map(yr => (
                      <label key={yr} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedYears.includes(yr)}
                          onChange={(e) => 
                            setSelectedYears(prev => e.target.checked ? [...prev, yr] : prev.filter(item => item !== yr))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{yr}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* KILOMETRES DRIVEN */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("kms")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>KILOMETRES DRIVEN</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.kms ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.kms && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    {[
                      { label: "Under 10,000 km", val: "under10" },
                      { label: "Under 30,000 km", val: "under30" },
                      { label: "Under 50,000 km", val: "under50" },
                      { label: "50,000+ km", val: "over50" }
                    ].map(kmObj => (
                      <label key={kmObj.val} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="radio"
                          name="kms-driven"
                          checked={selectedKms === kmObj.val}
                          onChange={() => setSelectedKms(kmObj.val)}
                          className="rounded-full border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{kmObj.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* LOCATION COLLAPSE */}
              <div className="border-b border-[#FFE0EB]/10 pb-4">
                <button
                  onClick={() => toggleCollapse("location")}
                  className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-on-surface cursor-pointer"
                >
                  <span>LOCATION</span>
                  <span className="material-symbols-outlined text-sm">{sidebarCollapses.location ? "expand_less" : "expand_more"}</span>
                </button>
                {sidebarCollapses.location && (
                  <div className="mt-4 space-y-2.5 animate-fade-in font-medium text-xs text-on-surface/80">
                    {LOCATIONS_LIST.map(loc => (
                      <label key={loc} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedLocations.includes(loc)}
                          onChange={(e) => 
                            setSelectedLocations(prev => e.target.checked ? [...prev, loc] : prev.filter(item => item !== loc))
                          }
                          className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                        />
                        <span>{loc}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </aside>

          {/* RIGHT: Results Area (AI Deck + Car List + Sort Panel) */}
          <div className="col-span-12 lg:col-span-9 flex flex-col gap-8">
            
            {/* AI Search Panel */}
            <div className="bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl p-6 lg:p-8 shadow-xl relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-5">
                <div>
                  <h4 className="font-label-caps text-[10px] tracking-[0.2em] font-bold text-[#F3C4D5] uppercase">
                    CAN&apos;T FIND WHAT YOU&apos;RE LOOKING FOR?
                  </h4>
                  <p className="text-sm font-bold text-[#FFE0EB] mt-1">
                    Tell our AI Concierge exactly what you want.
                  </p>
                </div>
                <div className="text-[#FF6B96] text-2xl select-none hidden md:block">✦</div>
              </div>
              <form onSubmit={handleAISearch} className="flex flex-col sm:flex-row items-center gap-3">
                <input
                  id="ai-concierge-search"
                  type="text"
                  value={aiSearchVal}
                  onChange={(e) => setAiSearchVal(e.target.value)}
                  className="w-full bg-[#210915] border border-[#FFE0EB]/25 rounded-xl px-5 py-3.5 text-xs text-[#FFE0EB] placeholder:text-[#D99BB2]/60 outline-none focus:border-[#BE2C55] font-medium"
                  placeholder='e.g., "Find me a BMW SUV under ₹80L with less than 30,000 km"'
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-105 font-label-caps text-[10px] font-black tracking-widest px-8 py-4 rounded-xl hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap uppercase w-full sm:w-auto shadow-md"
                >
                  FIND MY CAR →
                </button>
              </form>
            </div>

            {/* Results Title Deck */}
            <div id="browse-results-deck" className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#FFE0EB]/15 pb-6 gap-4">
              <div>
                <span className="font-label-caps text-xs tracking-widest font-bold text-[#FF6B96] block">
                  {sortedCars.length} VERIFIED CARS
                </span>
                <span className="text-[11px] text-[#D99BB2] font-medium">
                  Showing the best matches for you
                </span>
              </div>
              {/* Desktop Sort & View Controls (Hidden on Mobile) */}
              <div className="hidden lg:flex items-center gap-6 self-end sm:self-center font-label-caps text-[10px] font-bold tracking-widest">

                {/* Sort Panel selector */}
                <div className="flex items-center gap-2 text-[#FFE0EB]">
                  <span className="opacity-60 text-[#D99BB2]">SORT BY:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent border-0 p-0 text-[10px] font-bold tracking-widest outline-none text-[#FF6B96] cursor-pointer focus:ring-0 uppercase select-none"
                  >
                    <option value="Recommended" className="bg-[#3B1327] text-[#FFE0EB]">Recommended</option>
                    <option value="Newest First" className="bg-[#3B1327] text-[#FFE0EB]">Newest First</option>
                    <option value="Price: Low to High" className="bg-[#3B1327] text-[#FFE0EB]">Price: Low to High</option>
                    <option value="Price: High to Low" className="bg-[#3B1327] text-[#FFE0EB]">Price: High to Low</option>
                    <option value="KM: Low to High" className="bg-[#3B1327] text-[#FFE0EB]">KM: Low to High</option>
                  </select>
                </div>

                {/* Grid vs List View toggle */}
                <div className="hidden sm:flex items-center gap-2 border-l border-[#FFE0EB]/20 pl-4">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer ${
                      viewMode === "grid" ? "text-[#FFE0EB] bg-[#BE2C55]" : "text-[#D99BB2] hover:text-[#FF6B96]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">grid_view</span>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer ${
                      viewMode === "list" ? "text-[#FFE0EB] bg-[#BE2C55]" : "text-[#D99BB2] hover:text-[#FF6B96]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">format_list_bulleted</span>
                  </button>
                </div>

              </div>
            </div>

            {/* Empty Search State */}
            {sortedCars.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 px-6 text-center border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl shadow-lg">
                <span className="material-symbols-outlined text-5xl text-[#F3C4D5]/50 mb-5">search_off</span>
                <h3 className="font-headline-md text-2xl text-[#FFE0EB] mb-2 uppercase tracking-wide">
                  NO PERFECT MATCH YET
                </h3>
                <p className="text-xs text-[#D99BB2] max-w-sm mb-8 leading-relaxed font-medium">
                  We couldn&apos;t find a car matching all your filters. Try adjusting your filters or let our AI Concierge find the closest matches.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <button
                    onClick={handleClearFilters}
                    className="bg-[#210915] border border-[#FFE0EB]/30 hover:border-[#BE2C55] text-[#FFE0EB] text-[10px] font-bold tracking-widest font-label-caps px-6 py-3 rounded-full transition-all cursor-pointer uppercase shadow-xs"
                  >
                    ADJUST FILTERS
                  </button>
                  <button
                    onClick={() => {
                      (document.getElementById("ai-concierge-search") as HTMLInputElement | null)?.focus();
                    }}
                    className="bg-[#BE2C55] text-[#FFE0EB] hover:bg-[#BE2C55] text-[10px] font-bold tracking-widest font-label-caps px-6 py-3 rounded-full transition-all cursor-pointer uppercase shadow-xs"
                  >
                    ASK AI CONCIERGE
                  </button>
                </div>
              </div>
            )}

            {/* CARS LISTING GRID */}
            <div className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
                : "flex flex-col gap-6"
            }>
              {sortedCars.map((car) => (
                <div
                  key={car.id}
                  className={`group relative bg-[#3B1327] border border-[#FFE0EB]/20 rounded-2xl overflow-hidden hover:border-[#BE2C55]/70 shadow-sm hover:shadow-[0_14px_38px_rgba(0,0,0,0.6)] transition-all duration-300 ${
                    viewMode === "list" ? "flex flex-col md:flex-row h-auto md:h-[240px]" : "flex flex-col"
                  }`}
                >
                  {/* Car Image Wrapper */}
                  <div className={`relative overflow-hidden shrink-0 ${
                    viewMode === "list" ? "w-full md:w-[320px] h-[200px] md:h-full" : "aspect-[16/10]"
                  }`}>
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${car.imageUrl}')` }}
                    />
                    
                    {/* Top badging */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {car.verified && (
                        <div className="bg-[#BE2C55] text-[#FFE0EB] px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest shadow-xs">
                          ✓ INSPECTED
                        </div>
                      )}
                      {car.isNew && (
                        <div className="bg-emerald-600 text-white px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest shadow-xs">
                          NEW
                        </div>
                      )}
                    </div>

                    {/* Wishlist Trigger */}
                    <button
                      onClick={(e) => handleWishlistToggle(car.id, e)}
                      className={`absolute top-4 right-4 w-8 h-8 rounded-full border flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
                        wishlist.includes(car.id)
                          ? "bg-[#BE2C55] border-transparent text-[#FFE0EB]"
                          : "bg-[#2A0C1B]/90 border-[#FFE0EB]/30 text-[#FFE0EB] hover:text-[#FF6B96]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm font-bold">
                        {wishlist.includes(car.id) ? "favorite" : "favorite_border"}
                      </span>
                    </button>
                  </div>

                  {/* Car details Card body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Line 1: Year & Price */}
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <div>
                          <h3 className="font-headline-md text-lg md:text-xl text-[#FFE0EB] font-bold group-hover:text-[#F3C4D5] transition-colors leading-tight">
                            {car.name}
                          </h3>
                          <span className="text-[10px] text-[#D99BB2] font-medium block mt-0.5">
                            {car.variant}
                          </span>
                        </div>
                        <div className="text-[#FF6B96] font-price-display text-sm md:text-base font-extrabold whitespace-nowrap">
                          {car.price}
                        </div>
                      </div>

                      {/* Specs Row */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 font-label-caps text-[9px] text-[#D99BB2] font-semibold tracking-wider mb-4 border-t border-[#FFE0EB]/15 pt-3">
                        <span>{car.year}</span>
                        <span>•</span>
                        <span>{car.kms}</span>
                        <span>•</span>
                        <span>{car.fuel}</span>
                        <span>•</span>
                        <span>{car.transmission}</span>
                      </div>

                      {/* Trust badges row */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-5 text-[8.5px] font-bold tracking-wide uppercase text-[#F3C4D5]">
                        <span>✓ Owner Verified</span>
                        <span>•</span>
                        <span>✓ 250+ Pt Inspected</span>
                      </div>

                      {/* Location display */}
                      <div className="flex items-center gap-1 text-[10px] text-[#D99BB2] font-medium">
                        <span className="material-symbols-outlined text-xs select-none">location_on</span>
                        <span>{car.location}</span>
                      </div>
                    </div>

                    {/* Bottom CTA Deck */}
                    <div className="flex items-center gap-3 border-t border-[#FFE0EB]/15 pt-5 mt-5">
                      <a
                        href={`/cars/${car.id}`}
                        className="flex-1 bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-105 font-label-caps text-[9px] font-bold tracking-widest py-3 rounded-xl transition-all cursor-pointer text-center uppercase block shadow-xs hover:shadow-[0_4px_15px_rgba(190,44,85,0.35)]"
                      >
                        VIEW DETAILS
                      </a>
                      <button
                        onClick={(e) => handleCompareToggle(car, e)}
                        className={`px-4 py-3 rounded-xl border text-[9px] font-bold tracking-widest font-label-caps transition-all cursor-pointer uppercase ${
                          compareList.find(c => c.id === car.id)
                            ? "bg-[#BE2C55] border-transparent text-[#FFE0EB]"
                            : "border-[#FFE0EB]/25 bg-[#341022] text-[#FFE0EB] hover:border-[#BE2C55] hover:text-[#FF6B96]"
                        }`}
                      >
                        + COMPARE
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Floating Bottom Comparison Deck */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-lg px-6 animate-fade-up">
          <div className="bg-[#3B1327]/95 backdrop-blur-md border border-[#FFE0EB]/60 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-6">
            <div className="flex flex-col">
              <span className="font-label-caps text-[10px] tracking-widest font-bold text-[#FFE0EB]">
                {compareList.length} CAR{compareList.length > 1 ? "S" : ""} SELECTED
              </span>
              <span className="text-[9px] text-[#D99BB2] font-medium mt-0.5 truncate max-w-[240px]">
                {compareList.map(c => c.name.split(" ")[0]).join(" vs ")}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setCompareList([])}
                className="text-[9px] font-label-caps tracking-widest text-[#D99BB2] hover:text-[#FF6B96] cursor-pointer uppercase font-bold"
              >
                RESET
              </button>
              <button
                onClick={() => {
                  const ids = compareList.map(c => c.id).join(",");
                  window.location.href = `/compare?ids=${ids}`;
                }}
                className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] hover:brightness-105 font-label-caps text-[10px] font-bold tracking-widest px-5 py-2.5 rounded-xl transition-all cursor-pointer uppercase shadow-md"
              >
                COMPARE CARS →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Filter Modal Sheet */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="w-[330px] sm:w-[380px] max-w-[90vw] h-full bg-[#2A0C1B] border-l border-[#FFE0EB]/25 p-5 sm:p-6 flex flex-col justify-between shadow-2xl animate-fade-up">
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-[#FFE0EB]/15 mb-4 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#FF6B96] text-base">tune</span>
                  <span className="font-label-caps text-xs tracking-widest font-bold text-[#FFE0EB] uppercase">
                    FILTER &amp; SORT CARS
                  </span>
                  {activeFiltersCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#45162D] text-[#FFE0EB] border border-[#FFE0EB]/40 text-[9px] font-bold">
                      {activeFiltersCount} active
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-8 h-8 rounded-full border border-[#FFE0EB]/25 flex items-center justify-center text-[#F3C4D5] hover:text-[#FF6B96] transition-colors cursor-pointer"
                  aria-label="Close Filter"
                >
                  <span className="material-symbols-outlined text-sm font-bold">close</span>
                </button>
              </div>

              {/* Scrollable Filters List */}
              <div className="space-y-4 overflow-y-auto flex-1 pr-1 chat-container-scrollbar">
                {/* SORT BY SECTION */}
                <div className="border-b border-[#FFE0EB]/15 pb-3">
                  <button
                    onClick={() => toggleCollapse("price")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>SORT ORDER</span>
                    <span className="material-symbols-outlined text-sm">swap_vert</span>
                  </button>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-[#3B1327] border border-[#FFE0EB]/25 rounded-lg px-3 py-2 text-xs text-[#FFE0EB] font-bold tracking-wider outline-none cursor-pointer focus:border-[#BE2C55] transition-colors"
                  >
                    <option value="Recommended" className="bg-[#3B1327] text-[#FFE0EB]">Recommended</option>
                    <option value="Newest First" className="bg-[#3B1327] text-[#FFE0EB]">Newest First</option>
                    <option value="Price: Low to High" className="bg-[#3B1327] text-[#FFE0EB]">Price: Low to High</option>
                    <option value="Price: High to Low" className="bg-[#3B1327] text-[#FFE0EB]">Price: High to Low</option>
                    <option value="KM: Low to High" className="bg-[#3B1327] text-[#FFE0EB]">KM: Low to High</option>
                  </select>
                </div>

                {/* PRICE SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("price")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>PRICE RANGE</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.price ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.price && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {["under25", "25to50", "50to100", "over100"].map((range) => (
                        <label key={range} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedPriceRanges.includes(range)}
                            onChange={(e) =>
                              setSelectedPriceRanges((prev) =>
                                e.target.checked ? [...prev, range] : prev.filter((r) => r !== range)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>
                            {range === "under25"
                              ? "Under ₹25L"
                              : range === "25to50"
                              ? "₹25L – ₹50L"
                              : range === "50to100"
                              ? "₹50L – ₹1Cr"
                              : "₹1Cr+"}
                          </span>
                        </label>
                      ))}

                      {/* Custom Range */}
                      <div className="grid grid-cols-2 gap-2 pt-1.5">
                        <input
                          type="number"
                          value={customMin}
                          onChange={(e) => setCustomMin(e.target.value)}
                          placeholder="Min (Lakh)"
                          className="bg-[#3B1327] border border-[#FFE0EB]/25 rounded-lg px-2.5 py-1.5 text-[10px] outline-none text-[#FFE0EB] placeholder-[#94A3B8]/50 focus:border-[#BE2C55]"
                        />
                        <input
                          type="number"
                          value={customMax}
                          onChange={(e) => setCustomMax(e.target.value)}
                          placeholder="Max (Lakh)"
                          className="bg-[#3B1327] border border-[#FFE0EB]/25 rounded-lg px-2.5 py-1.5 text-[10px] outline-none text-[#FFE0EB] placeholder-[#94A3B8]/50 focus:border-[#BE2C55]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* BRAND SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("brand")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>BRAND</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.brand ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.brand && (
                    <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 chat-container-scrollbar animate-fade-in font-medium text-xs text-on-surface/85">
                      {BRANDS_LIST.slice(1).map((br) => (
                        <label key={br} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(br)}
                            onChange={(e) =>
                              setSelectedBrands((prev) =>
                                e.target.checked ? [...prev, br] : prev.filter((item) => item !== br)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{br}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* BODY TYPE SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("body")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>BODY TYPE</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.body ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.body && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {BODY_TYPES.map((bd) => (
                        <label key={bd} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedBody.includes(bd)}
                            onChange={(e) =>
                              setSelectedBody((prev) =>
                                e.target.checked ? [...prev, bd] : prev.filter((item) => item !== bd)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{bd}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* FUEL TYPE SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("fuel")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>FUEL TYPE</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.fuel ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.fuel && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {FUEL_TYPES.map((fl) => (
                        <label key={fl} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFuel.includes(fl)}
                            onChange={(e) =>
                              setSelectedFuel((prev) =>
                                e.target.checked ? [...prev, fl] : prev.filter((item) => item !== fl)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{fl}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* TRANSMISSION SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("transmission")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>TRANSMISSION</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.transmission ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.transmission && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {["Automatic", "Manual"].map((tr) => (
                        <label key={tr} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedTrans.includes(tr)}
                            onChange={(e) =>
                              setSelectedTrans((prev) =>
                                e.target.checked ? [...prev, tr] : prev.filter((item) => item !== tr)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{tr}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* YEAR SECTION */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("year")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>MANUFACTURE YEAR</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.year ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.year && (
                    <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 chat-container-scrollbar animate-fade-in font-medium text-xs text-on-surface/85">
                      {YEARS_LIST.map((yr) => (
                        <label key={yr} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedYears.includes(yr)}
                            onChange={(e) =>
                              setSelectedYears((prev) =>
                                e.target.checked ? [...prev, yr] : prev.filter((item) => item !== yr)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{yr}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* KILOMETRES DRIVEN */}
                <div className="border-b border-[#FFE0EB]/10 pb-3">
                  <button
                    onClick={() => toggleCollapse("kms")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>KILOMETRES DRIVEN</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.kms ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.kms && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {[
                        { label: "Under 10,000 km", val: "under10" },
                        { label: "Under 30,000 km", val: "under30" },
                        { label: "Under 50,000 km", val: "under50" },
                        { label: "50,000+ km", val: "over50" },
                      ].map((kmObj) => (
                        <label key={kmObj.val} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="mobile-kms-driven"
                            checked={selectedKms === kmObj.val}
                            onChange={() => setSelectedKms(kmObj.val)}
                            className="rounded-full border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{kmObj.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* LOCATION */}
                <div className="pb-3">
                  <button
                    onClick={() => toggleCollapse("location")}
                    className="flex justify-between items-center w-full text-left font-label-caps text-[10px] font-bold tracking-wider text-primary uppercase mb-2 cursor-pointer"
                  >
                    <span>LOCATION</span>
                    <span className="material-symbols-outlined text-sm">{sidebarCollapses.location ? "expand_less" : "expand_more"}</span>
                  </button>
                  {sidebarCollapses.location && (
                    <div className="space-y-2 font-medium text-xs text-on-surface/85 animate-fade-in">
                      {LOCATIONS_LIST.map((loc) => (
                        <label key={loc} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedLocations.includes(loc)}
                            onChange={(e) =>
                              setSelectedLocations((prev) =>
                                e.target.checked ? [...prev, loc] : prev.filter((item) => item !== loc)
                              )
                            }
                            className="rounded border-primary/30 text-primary bg-background focus:ring-0 w-4 h-4 cursor-pointer"
                          />
                          <span>{loc}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex gap-3 border-t border-[#FFE0EB]/15 pt-4 shrink-0">
              <button
                onClick={handleClearFilters}
                className="flex-1 bg-[#3B1327] border border-[#FFE0EB]/25 text-[#FFE0EB] hover:bg-[#45162D] font-label-caps text-[10px] font-bold tracking-widest py-3 rounded-xl cursor-pointer transition-colors"
              >
                RESET
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-[10px] font-bold tracking-widest py-3 rounded-xl cursor-pointer hover:brightness-105 transition-all uppercase shadow-md"
              >
                {activeFiltersCount > 0 ? `APPLY (${activeFiltersCount})` : "APPLY FILTERS"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Just Arrived Section */}
      <section className="py-16 border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="mb-12">
            <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block mb-3">NEW LISTINGS</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">JUST ARRIVED</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {carsList.slice(0, 3).map(car => (
              <div key={`new-${car.id}`} className="group bg-[#3B1327] border border-[#FFE0EB]/20 rounded-xl overflow-hidden hover:border-[#BE2C55]/50 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${car.imageUrl}')` }}
                  />
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-0.5 rounded font-label-caps text-[8px] font-bold tracking-widest shadow-xs">
                    NEW LISTING
                  </div>
                  <div className="absolute bottom-4 right-4 bg-[#2A0C1B]/85 backdrop-blur-sm text-[8px] font-bold tracking-wider px-3 py-1 text-[#FF6B96] rounded border border-[#FFE0EB]/25">
                    {car.timeAdded || "Listed 2 hours ago"}
                  </div>
                </div>
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <h4 className="font-headline-md text-base text-[#FFE0EB] font-bold mb-1">{car.name}</h4>
                    <span className="text-[9px] text-[#D99BB2] font-bold uppercase tracking-widest">{car.year} • {car.kms}</span>
                  </div>
                  <div className="text-[#FF6B96] font-price-display text-xs font-bold">{car.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse By Budget Section */}
      <section className="py-16 border-t border-[#FFE0EB]/15 bg-[#2A0C1B]">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="mb-12 text-center">
            <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block mb-3">EXPLORE RANGES</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">FIND YOUR CAR BY BUDGET</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "UNDER ₹25 LAKH", desc: "Premium Entry Segment", queryVal: "under25" },
              { label: "₹25–50 LAKH", desc: "Mid Luxury Sedans & SUVs", queryVal: "25to50" },
              { label: "₹50 LAKH–1 CRORE", desc: "High Luxury Flagships", queryVal: "50to100" },
              { label: "ABOVE 1 CRORE", desc: "Exotics & Hypercars", queryVal: "over100" }
            ].map(range => (
              <div
                key={range.label}
                onClick={() => {
                  handleClearFilters();
                  setSelectedPriceRanges([range.queryVal]);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group border border-[#FFE0EB]/20 bg-[#3B1327] rounded-2xl p-8 hover:border-[#BE2C55]/50 hover:-translate-y-1.5 transition-all duration-300 text-center cursor-pointer flex flex-col justify-between h-[180px] shadow-sm hover:shadow-xl"
              >
                <div>
                  <h4 className="font-headline-md text-base text-[#FFE0EB] font-bold group-hover:text-[#F3C4D5] transition-colors leading-snug">
                    {range.label}
                  </h4>
                  <p className="text-[10px] text-[#D99BB2] mt-2 font-medium tracking-wide uppercase">
                    {range.desc}
                  </p>
                </div>
                <div className="text-[#FF6B96] text-xs font-bold font-label-caps tracking-widest group-hover:translate-x-1.5 transition-transform flex items-center justify-center gap-1.5">
                  EXPLORE <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore By Brand Grid Section */}
      <section className="py-16 border-t border-[#FFE0EB]/15 bg-[#341022]">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="mb-12 text-center">
            <span className="font-label-caps text-xs tracking-widest font-bold text-[#F3C4D5] block mb-3">EXCLUSIVE PARTNERS</span>
            <h2 className="font-headline-lg text-headline-lg text-[#FFE0EB]">EXPLORE BY BRAND</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-5">
            {["BMW", "Mercedes-Benz", "Audi", "Porsche", "Land Rover", "Jaguar", "Lexus", "Volvo", "Bentley", "Ferrari", "Lamborghini", "Aston Martin"].map(br => (
              <div
                key={br}
                onClick={() => {
                  handleClearFilters();
                  setSelectedBrandChip(br);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group border border-[#FFE0EB]/20 bg-[#3B1327] rounded-xl p-5 hover:border-[#BE2C55]/50 text-center cursor-pointer transition-all duration-300 h-[100px] flex flex-col items-center justify-center shadow-sm hover:shadow-xl"
              >
                <span className="text-[10px] font-bold text-[#FFE0EB] group-hover:text-[#F3C4D5] tracking-widest font-label-caps transition-colors uppercase leading-normal">
                  {br}
                </span>
                <span className="text-[7.5px] font-bold text-[#D99BB2] tracking-[0.18em] uppercase mt-1 select-none">
                  EXPLORE COLLECTION
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

