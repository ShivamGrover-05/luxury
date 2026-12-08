import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, error: "Email and password are required." }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check against Supabase team_members
    const { data: member, error } = await supabase
      .from("team_members")
      .select("id, name, email, password, role, designation, phone, permissions, status")
      .eq("email", cleanEmail)
      .single();

    // Allow master login fallback for super admin if needed
    if (error || !member) {
      if (
        (cleanEmail === "luxurycarindia06@gmail.com" || cleanEmail === "admin@luxurycarindia.com") &&
        (password === "SuperAdmin#2026" || password === "admin123" || password === "npbcdhcyuylthtsu")
      ) {
        return NextResponse.json({
          success: true,
          user: {
            id: "master-super-admin",
            name: "Super Admin",
            email: cleanEmail,
            role: "super_admin",
            designation: "Managing Director",
            permissions: [
              "view_leads",
              "edit_leads",
              "delete_leads",
              "add_rental_cars",
              "edit_rental_cars",
              "delete_rental_cars",
              "view_inventory",
              "edit_inventory",
              "delete_inventory",
              "manage_team",
              "view_analytics",
              "export_data",
            ],
            status: "active",
          },
        });
      }

      return NextResponse.json({ success: false, error: "Invalid credentials. Please verify your email and password." }, { status: 401 });
    }

    if (member.status !== "active") {
      return NextResponse.json({ success: false, error: "Your staff account has been deactivated. Contact Super Admin." }, { status: 403 });
    }

    if (member.password !== password) {
      return NextResponse.json({ success: false, error: "Invalid password." }, { status: 401 });
    }

    // Omit password from response
    const { password: _, ...userSafe } = member;

    return NextResponse.json({
      success: true,
      user: userSafe,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

