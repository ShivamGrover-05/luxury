import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export const DEFAULT_RENTAL_FLEET_DATA = [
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
    category: "Executive VIP Limousine",
    daily_rate: "₹1,10,000 / Day",
    weekly_rate: "₹6,00,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    description: "Handcrafted twin-turbo V12 flagship with First-Class Rear Suite and silver champagne flutes.",
    status: "Available",
  },
  {
    id: "rent-5",
    name: "Bentley Continental GT V8",
    brand: "Bentley",
    category: "Grand Tourer",
    daily_rate: "₹95,000 / Day",
    weekly_rate: "₹5,20,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    description: "Unmatched British grand touring luxury with diamond-in-diamond quilted leather and rotating display.",
    status: "Available",
  },
  {
    id: "rent-6",
    name: "Range Rover Autobiography LWB",
    brand: "Land Rover",
    category: "Ultra Luxury SUV",
    daily_rate: "₹75,000 / Day",
    weekly_rate: "₹4,20,000 / Week",
    security_deposit: "₹1,50,000",
    image_url: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80",
    description: "Executive class seating with hot stone massage, Meridian 3D sound, and sovereign road presence.",
    status: "Available",
  },
];

let inMemoryRentals = [...DEFAULT_RENTAL_FLEET_DATA];

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("rental_cars")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      return NextResponse.json({
        success: true,
        rentals: data,
        rentalCars: data,
      });
    }

    return NextResponse.json({
      success: true,
      rentals: inMemoryRentals,
      rentalCars: inMemoryRentals,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: true,
      rentals: inMemoryRentals,
      rentalCars: inMemoryRentals,
    });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      brand,
      category,
      daily_rate,
      weekly_rate,
      security_deposit,
      image_url,
      description,
      status = "Available",
      location,
      features,
    } = body;

    if (!name || !brand || !daily_rate) {
      return NextResponse.json(
        { success: false, error: "Name, brand, and daily rental rate are required." },
        { status: 400 }
      );
    }

    const formattedDaily = String(daily_rate).startsWith("₹") ? String(daily_rate) : `₹${Number(daily_rate).toLocaleString("en-IN")} / Day`;
    const formattedWeekly = weekly_rate ? (String(weekly_rate).startsWith("₹") ? String(weekly_rate) : `₹${Number(weekly_rate).toLocaleString("en-IN")} / Week`) : "";
    const formattedDeposit = security_deposit ? (String(security_deposit).startsWith("₹") ? String(security_deposit) : `₹${Number(security_deposit).toLocaleString("en-IN")}`) : "";

    const newCar = {
      id: `rent-${Date.now()}`,
      name: String(name).trim(),
      brand: String(brand).trim(),
      category: category || "Ultra Luxury",
      daily_rate: formattedDaily,
      weekly_rate: formattedWeekly,
      security_deposit: formattedDeposit,
      image_url:
        image_url ||
        "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=1200&q=80",
      description: description || "Pristine luxury rental vehicle available for VIP hire and chauffeur service.",
      status: status || "Available",
      location: location || "Mumbai / Delhi NCR / Bangalore",
      features: Array.isArray(features) ? features : ["Chauffeur Option", "VIP Escort", "Fully Insured"],
    };

    inMemoryRentals = [newCar, ...inMemoryRentals];

    // Also attempt to sync to Supabase
    try {
      await supabase.from("rental_cars").insert([newCar]);
    } catch (e) {
      console.warn("Supabase insert warning:", e);
    }

    return NextResponse.json({
      success: true,
      rental: newCar,
      rentalCars: inMemoryRentals,
      rentals: inMemoryRentals,
      message: `Rental car ${name} added to fleet!`,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, name, brand, category, daily_rate, weekly_rate, security_deposit, image_url, description, status, location } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Rental car ID is required." }, { status: 400 });
    }

    const formattedDaily = daily_rate ? (String(daily_rate).startsWith("₹") ? String(daily_rate) : `₹${Number(daily_rate).toLocaleString("en-IN")} / Day`) : undefined;
    const formattedWeekly = weekly_rate ? (String(weekly_rate).startsWith("₹") ? String(weekly_rate) : `₹${Number(weekly_rate).toLocaleString("en-IN")} / Week`) : undefined;
    const formattedDeposit = security_deposit ? (String(security_deposit).startsWith("₹") ? String(security_deposit) : `₹${Number(security_deposit).toLocaleString("en-IN")}`) : undefined;

    inMemoryRentals = inMemoryRentals.map((c) => {
      if (c.id === id) {
        return {
          ...c,
          ...(name && { name }),
          ...(brand && { brand }),
          ...(category && { category }),
          ...(formattedDaily && { daily_rate: formattedDaily }),
          ...(formattedWeekly && { weekly_rate: formattedWeekly }),
          ...(formattedDeposit && { security_deposit: formattedDeposit }),
          ...(image_url && { image_url }),
          ...(description !== undefined && { description }),
          ...(status && { status }),
          ...(location && { location }),
        };
      }
      return c;
    });

    try {
      await supabase
        .from("rental_cars")
        .update({
          ...(name && { name }),
          ...(brand && { brand }),
          ...(category && { category }),
          ...(formattedDaily && { daily_rate: formattedDaily }),
          ...(formattedWeekly && { weekly_rate: formattedWeekly }),
          ...(formattedDeposit && { security_deposit: formattedDeposit }),
          ...(image_url && { image_url }),
          ...(description !== undefined && { description }),
          ...(status && { status }),
          ...(location && { location }),
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);
    } catch (e) {
      console.warn("Supabase update warning:", e);
    }

    return NextResponse.json({
      success: true,
      rentals: inMemoryRentals,
      rentalCars: inMemoryRentals,
      message: "Rental car details updated!",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Rental ID is required." }, { status: 400 });
    }

    inMemoryRentals = inMemoryRentals.filter((c) => c.id !== id);

    try {
      await supabase.from("rental_cars").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase delete warning:", e);
    }

    return NextResponse.json({
      success: true,
      rentals: inMemoryRentals,
      rentalCars: inMemoryRentals,
      message: "Rental car removed from fleet.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

