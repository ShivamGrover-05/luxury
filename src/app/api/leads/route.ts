import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import { sendLeadNotificationEmail } from "@/lib/emailService";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    let query = supabase
      .from("leads")
      .select("*, assigned:team_members(id, name, designation)")
      .order("created_at", { ascending: false });

    if (type && type !== "all") {
      query = query.eq("lead_type", type);
    }

    const { data, error } = await query;

    if (error) {
      console.warn("Supabase leads error:", error.message);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, leads: data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      lead_type = "rent_a_car",
      car_name,
      car_id,
      rental_duration,
      start_date,
      city,
      notes,
    } = body;

    if (!name || !phone) {
      return NextResponse.json({ success: false, error: "Name and phone number are required." }, { status: 400 });
    }

    // Insert into Supabase leads table
    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          name: name.trim(),
          email: (email || "").trim(),
          phone: phone.trim(),
          lead_type,
          car_name: car_name || "",
          car_id: car_id || "",
          rental_duration: rental_duration || "",
          start_date: start_date || "",
          city: city || "",
          notes: notes || "",
          status: "New",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Failed to insert lead:", error.message);
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    // Send instant alert email to luxurycarindia06@gmail.com
    try {
      await sendLeadNotificationEmail({
        leadType: lead_type,
        name,
        email: email || "customer@lead.com",
        phone,
        carName: car_name,
        rentalDuration: rental_duration,
        startDate: start_date,
        city,
        notes,
      });
    } catch (mailErr) {
      console.warn("Lead email alert notification notice:", mailErr);
    }

    return NextResponse.json({
      success: true,
      lead: data,
      message: "Lead submitted successfully! Our luxury concierge team has received your request.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, notes, assigned_to } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Lead ID is required." }, { status: 400 });
    }

    const updates: Record<string, any> = { updated_at: new Date().toISOString() };
    if (status) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    if (assigned_to !== undefined) updates.assigned_to = assigned_to;

    const { data, error } = await supabase
      .from("leads")
      .update(updates)
      .eq("id", id)
      .select("*, assigned:team_members(id, name, designation)")
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, lead: data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Lead ID is required." }, { status: 400 });
    }

    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Lead removed." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

