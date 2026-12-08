// Storage and synchronization for luxury vehicle inventory

export interface CarListing {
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
  gallery?: string[];
  description?: string;
  verified: boolean;
  status: "Available" | "Reserved" | "Sold";
  views: number;
  inquiries: number;
  isNew?: boolean;
  timeAdded?: string;
  engineSize?: string;
  power?: string;
  owners?: string;
  registration?: string;
  color?: string;
  createdAt?: string;
}

export const MASTER_DEFAULT_CARS: CarListing[] = [
  {
    id: "car-1",
    brand: "Rolls Royce",
    name: "Rolls Royce Ghost",
    variant: "Extended Wheelbase V12",
    year: 2023,
    kms: "1,500 KM",
    kmValue: 1500,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹9.50 Cr",
    priceValue: 950.0,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=1200&q=80",
    description: "Immaculate Rolls-Royce Ghost Extended Wheelbase finished in bespoke Diamond Black with Mandarin leather interior. Features Starlight Headliner, rear theatre configuration, lambswool footmats, and Bespoke Audio. Single owner with complete authorized Rolls-Royce service history.",
    verified: true,
    status: "Available",
    views: 1420,
    inquiries: 18,
    isNew: true,
    timeAdded: "Listed today",
    engineSize: "6750 cc V12 Twin-Turbo",
    power: "563 HP",
    owners: "1st Owner",
    registration: "Maharashtra (MH01)",
    color: "Diamond Black Metallic"
  },
  {
    id: "car-2",
    brand: "Lamborghini",
    name: "Lamborghini Aventador SVJ",
    variant: "LP 770-4 V12",
    year: 2021,
    kms: "2,800 KM",
    kmValue: 2800,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹8.90 Cr",
    priceValue: 890.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
    description: "Limited production Lamborghini Aventador SVJ equipped with ALA 2.0 active aerodynamics, full carbon fiber exterior package, and carbon ceramic brakes with yellow calipers. Interior in Nero Cosmus Alcantara with Giallo Taurus stitching.",
    verified: true,
    status: "Available",
    views: 2850,
    inquiries: 34,
    isNew: true,
    timeAdded: "Listed 2 days ago",
    engineSize: "6498 cc V12 Naturally Aspirated",
    power: "770 HP",
    owners: "1st Owner",
    registration: "Karnataka (KA01)",
    color: "Giallo Tenerife Pearl"
  },
  {
    id: "car-3",
    brand: "Ferrari",
    name: "Ferrari SF90 Stradale",
    variant: "Assetto Fiorano Hybrid",
    year: 2022,
    kms: "4,200 KM",
    kmValue: 4200,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹7.20 Cr",
    priceValue: 720.0,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    description: "Sensational 986 HP Ferrari SF90 Stradale with track-focused Assetto Fiorano specification including Multimatic shock absorbers, titanium exhaust, carbon fiber wheels, and Michelin Pilot Sport Cup 2 tires. Rosso Corsa with Nero roof.",
    verified: true,
    status: "Reserved",
    views: 3120,
    inquiries: 42,
    isNew: false,
    timeAdded: "Listed 3 days ago",
    engineSize: "3990 cc V8 Twin-Turbo Plug-in Hybrid",
    power: "986 HP",
    owners: "1st Owner",
    registration: "Delhi (DL1C)",
    color: "Rosso Corsa"
  },
  {
    id: "car-4",
    brand: "Porsche",
    name: "Porsche 911 GT3 RS",
    variant: "Clubsport Package (992)",
    year: 2023,
    kms: "950 KM",
    kmValue: 950,
    fuel: "Petrol",
    transmission: "PDK Automatic",
    price: "₹3.80 Cr",
    priceValue: 380.0,
    location: "Mumbai, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    description: "Brand new generation 992 GT3 RS with Weissach and Clubsport packages. Equipped with carbon roll cage, magnesium lightweight wheels, front-axle lift system, and PCCB carbon ceramic brakes. Finished in Ice Grey Metallic with Pyro Red accents.",
    verified: true,
    status: "Available",
    views: 4200,
    inquiries: 58,
    isNew: true,
    timeAdded: "Listed 4 hours ago",
    engineSize: "3996 cc Flat-6 Naturally Aspirated",
    power: "525 HP",
    owners: "1st Owner",
    registration: "Maharashtra (MH02)",
    color: "Ice Grey Metallic"
  },
  {
    id: "car-5",
    brand: "Bentley",
    name: "Bentley Continental GT",
    variant: "Mulliner W12",
    year: 2021,
    kms: "8,900 KM",
    kmValue: 8900,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹4.80 Cr",
    priceValue: 480.0,
    location: "Hyderabad, Telangana",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    description: "Exquisite Bentley Continental GT Mulliner powered by the monumental 6.0L twin-turbo W12 engine. Features rotating dashboard display, Naim for Bentley 2,200-watt audio system, diamond-in-diamond quilted hides, and dark tint 22-inch wheels.",
    verified: true,
    status: "Available",
    views: 1810,
    inquiries: 22,
    isNew: false,
    timeAdded: "Listed 5 days ago",
    engineSize: "5950 cc W12 Twin-Turbo",
    power: "626 HP",
    owners: "1st Owner",
    registration: "Telangana (TS09)",
    color: "Sequin Blue Metallic"
  },
  {
    id: "car-6",
    brand: "Jaguar",
    name: "Jaguar F-Type R-Dynamic",
    variant: "Supercharged V8 AWD",
    year: 2021,
    kms: "14,000 KM",
    kmValue: 14000,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹92.00 Lakh",
    priceValue: 92.0,
    location: "Pune, Maharashtra",
    imageUrl: "https://images.unsplash.com/photo-1574617977102-ad9159723fba?auto=format&fit=crop&w=1200&q=80",
    description: "Stunning Jaguar F-Type R-Dynamic featuring the unmistakable supercharged 5.0L V8 with switchable active sports exhaust, Meridian Surround Sound, panoramic glass roof, and Windsor leather performance bucket seats.",
    verified: true,
    status: "Available",
    views: 940,
    inquiries: 12,
    isNew: false,
    timeAdded: "Listed 1 week ago",
    engineSize: "5000 cc Supercharged V8",
    power: "444 HP",
    owners: "1st Owner",
    registration: "Maharashtra (MH12)",
    color: "Firenze Red Metallic"
  },
  {
    id: "car-7",
    brand: "BMW",
    name: "BMW X5 xDrive40i",
    variant: "M Sport Package",
    year: 2023,
    kms: "18,400 KM",
    kmValue: 18400,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹78.50 Lakh",
    priceValue: 78.5,
    location: "Gurgaon, Haryana",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    description: "Sophisticated luxury SUV with BMW Laserlight, Sky Lounge panoramic roof, Harman Kardon audio, adaptive air suspension, and CraftedClarity glass gear selector. Flawlessly maintained under BMW BSI service package.",
    verified: true,
    status: "Available",
    views: 1280,
    inquiries: 19,
    isNew: true,
    timeAdded: "Listed 2 hours ago",
    engineSize: "2998 cc Inline-6 Turbo",
    power: "335 HP",
    owners: "1st Owner",
    registration: "Haryana (HR26)",
    color: "Black Sapphire Metallic"
  },
  {
    id: "car-8",
    brand: "Mercedes-Benz",
    name: "Mercedes-Benz E-Class E350d",
    variant: "Elite Expression LWB",
    year: 2021,
    kms: "24,000 KM",
    kmValue: 24000,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹68.00 Lakh",
    priceValue: 68.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
    description: "Chauffeur-driven luxury saloon with rear reclining executive seats, rear MBUX touchscreen tablet, Air Body Control air suspension, Burmester high-end surround sound, and panoramic sunroof.",
    verified: true,
    status: "Available",
    views: 990,
    inquiries: 14,
    isNew: false,
    timeAdded: "Listed 1 day ago",
    engineSize: "2925 cc Inline-6 Turbo Diesel",
    power: "282 HP",
    owners: "1st Owner",
    registration: "Karnataka (KA03)",
    color: "Obsidian Black Metallic"
  },
  {
    id: "car-9",
    brand: "Audi",
    name: "Audi Q7 55 TFSI",
    variant: "Technology Quattro",
    year: 2022,
    kms: "12,500 KM",
    kmValue: 12500,
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹74.00 Lakh",
    priceValue: 74.0,
    location: "Delhi NCR",
    imageUrl: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80",
    description: "7-seater flagship luxury SUV featuring Matrix LED headlights, Audi Virtual Cockpit Plus, Bang & Olufsen 3D Premium Sound, adaptive air suspension, and dual MMI touch displays.",
    verified: true,
    status: "Available",
    views: 1100,
    inquiries: 16,
    isNew: true,
    timeAdded: "Listed 6 hours ago",
    engineSize: "2995 cc V6 Turbocharged",
    power: "335 HP",
    owners: "1st Owner",
    registration: "Delhi (DL3C)",
    color: "Navarra Blue Metallic"
  },
  {
    id: "car-10",
    brand: "Land Rover",
    name: "Land Rover Defender 110",
    variant: "HSE Luxury D300",
    year: 2023,
    kms: "8,900 KM",
    kmValue: 8900,
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹1.25 Crore",
    priceValue: 125.0,
    location: "Hyderabad, Telangana",
    imageUrl: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=80",
    description: "Iconic off-roader with air suspension, Terrain Response 2, Meridian 700W Surround Sound, 3D surround camera, ClearSight interior rearview mirror, and electronic active differential with torque vectoring.",
    verified: true,
    status: "Sold",
    views: 3400,
    inquiries: 45,
    isNew: false,
    timeAdded: "Listed 3 days ago",
    engineSize: "2997 cc Inline-6 Turbo Diesel",
    power: "296 HP",
    owners: "1st Owner",
    registration: "Telangana (TS09)",
    color: "Pangea Green"
  },
  {
    id: "car-11",
    brand: "Lexus",
    name: "Lexus RX 450h",
    variant: "Executive Hybrid AWD",
    year: 2022,
    kms: "22,000 KM",
    kmValue: 22000,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹88.00 Lakh",
    priceValue: 88.0,
    location: "Bangalore, Karnataka",
    imageUrl: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
    description: "Self-charging luxury hybrid SUV with Mark Levinson 15-speaker audio, semi-aniline perforated leather seats with heating & ventilation, 360-degree panoramic view monitor, and heads-up display.",
    verified: true,
    status: "Available",
    views: 870,
    inquiries: 11,
    isNew: false,
    timeAdded: "Listed 4 days ago",
    engineSize: "3456 cc V6 Hybrid",
    power: "308 HP",
    owners: "1st Owner",
    registration: "Karnataka (KA05)",
    color: "Sonic Titanium"
  },
  {
    id: "car-12",
    brand: "Volvo",
    name: "Volvo XC90 B6",
    variant: "Inscription Mild Hybrid",
    year: 2022,
    kms: "19,200 KM",
    kmValue: 19200,
    fuel: "Hybrid",
    transmission: "Automatic",
    price: "₹82.00 Lakh",
    priceValue: 82.0,
    location: "Chennai, Tamil Nadu",
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    description: "Scandinavian luxury 7-seater with Bowers & Wilkins 19-speaker high-fidelity sound, Orrefors crystal gear shifter, air suspension with Four-C active chassis, and advanced Pilot Assist semi-autonomous driving.",
    verified: true,
    status: "Available",
    views: 790,
    inquiries: 9,
    isNew: false,
    timeAdded: "Listed 5 days ago",
    engineSize: "1969 cc Turbo+Supercharged Hybrid",
    power: "300 HP",
    owners: "1st Owner",
    registration: "Tamil Nadu (TN07)",
    color: "Crystal White Metallic"
  }
];

const STORAGE_KEY = "lci_cars_inventory_v2";

/**
 * Parses user input price into Lakhs numeric value
 */
export function parsePriceToLakhs(priceStr: string): number {
  if (!priceStr) return 0;
  const clean = priceStr.replace(/[₹,\s]/g, "").toLowerCase();
  
  if (clean.includes("cr")) {
    const num = parseFloat(clean.replace("cr", ""));
    return isNaN(num) ? 0 : num * 100;
  }
  if (clean.includes("lakh")) {
    const num = parseFloat(clean.replace("lakh", ""));
    return isNaN(num) ? 0 : num;
  }
  const rawNum = parseFloat(clean);
  if (isNaN(rawNum)) return 0;
  if (rawNum > 100000) {
    return rawNum / 100000;
  }
  return rawNum;
}

/**
 * Parses mileage string to numeric kilometers
 */
export function parseKmsToNumber(kmsStr: string): number {
  if (!kmsStr) return 0;
  const clean = kmsStr.replace(/[^0-9]/g, "");
  return parseInt(clean, 10) || 0;
}

/**
 * Compresses an image file from File Explorer/System File Manager to high-quality lightweight WebP/JPEG data URL
 */
export function compressImageFile(file: File, maxDimension: number = 1600, quality: number = 0.86): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      return reject(new Error("Please select a valid image file."));
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Failed to load image in browser."));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          return resolve(reader.result as string);
        }

        // Apply slight sharpening / smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        // Try WebP first for optimal compression and clarity
        try {
          const webpData = canvas.toDataURL("image/webp", quality);
          if (webpData.startsWith("data:image/webp")) {
            return resolve(webpData);
          }
        } catch {}

        // Fallback to JPEG
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Retrieves all stored cars from localStorage or defaults
 */
export function getStoredCars(): CarListing[] {
  if (typeof window === "undefined") {
    return MASTER_DEFAULT_CARS;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MASTER_DEFAULT_CARS));
      return MASTER_DEFAULT_CARS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return MASTER_DEFAULT_CARS;
  } catch {
    return MASTER_DEFAULT_CARS;
  }
}

/**
 * Saves cars list to localStorage and broadcasts update event
 */
export function saveStoredCars(cars: CarListing[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
    window.dispatchEvent(new CustomEvent("lci_inventory_updated", { detail: cars }));
    
    // BroadcastChannel for cross-tab sync
    if (typeof BroadcastChannel !== "undefined") {
      try {
        const bc = new BroadcastChannel("lci_inventory_channel");
        bc.postMessage({ type: "SYNC", cars });
        bc.close();
      } catch {}
    }
  } catch (err) {
    console.warn("Storage quota warning:", err);
  }
}

/**
 * Adds a new car
 */
export function addStoredCar(car: CarListing): CarListing[] {
  const current = getStoredCars();
  const updated = [car, ...current];
  saveStoredCars(updated);
  return updated;
}

/**
 * Updates an existing car
 */
export function updateStoredCar(car: CarListing): CarListing[] {
  const current = getStoredCars();
  const updated = current.map((c) => (c.id === car.id ? { ...c, ...car } : c));
  saveStoredCars(updated);
  return updated;
}

/**
 * Deletes a car by ID
 */
export function deleteStoredCar(id: string): CarListing[] {
  const current = getStoredCars();
  const updated = current.filter((c) => c.id !== id);
  saveStoredCars(updated);
  return updated;
}

/**
 * Resets inventory back to factory master defaults
 */
export function resetStoredCars(): CarListing[] {
  saveStoredCars(MASTER_DEFAULT_CARS);
  return MASTER_DEFAULT_CARS;
}

