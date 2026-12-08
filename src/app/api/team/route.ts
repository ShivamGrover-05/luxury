import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import { sendTeamMemberWelcomeEmail } from "@/lib/emailService";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("team_members")
      .select("id, name, email, role, designation, phone, permissions, status, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("Supabase team query error:", error.message);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, team: data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, role, designation, phone, permissions, sendEmail = true } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { success: false, error: "Name, email, password, and role are required." },
        { status: 400 }
      );
    }

    // Default permissions based on role if none provided
    let assignedPermissions = permissions;
    if (!Array.isArray(assignedPermissions) || assignedPermissions.length === 0) {
      if (role === "super_admin") {
        assignedPermissions = [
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
        ];
      } else if (role === "manager") {
        assignedPermissions = [
          "view_leads",
          "edit_leads",
          "add_rental_cars",
          "edit_rental_cars",
          "view_inventory",
          "view_analytics",
        ];
      } else {
        assignedPermissions = ["view_leads", "edit_leads", "view_inventory"];
      }
    }

    const { data, error } = await supabase
      .from("team_members")
      .insert([
        {
          name,
          email: email.trim().toLowerCase(),
          password,
          role,
          designation: designation || (role === "super_admin" ? "Super Admin" : role === "manager" ? "Manager" : "Executive"),
          phone: phone || "",
          permissions: assignedPermissions,
          status: "active",
        },
      ])
      .select("id, name, email, role, designation, phone, permissions, status")
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    // Send credentials email to the new team member's Gmail
    let emailSent = false;
    let emailError: string | null = null;
    if (sendEmail) {
      try {
        await sendTeamMemberWelcomeEmail({
          name,
          email,
          password,
          role,
          designation: designation || "Executive",
          permissions: assignedPermissions,
        });
        emailSent = true;
      } catch (mailErr: any) {
        console.error("Failed to dispatch welcome email:", mailErr);
        emailError = mailErr?.message || "Email dispatch failed";
      }
    }

    return NextResponse.json({
      success: true,
      member: data,
      emailSent,
      emailError,
      message: `Team member ${name} created successfully! ${emailSent ? "Credentials sent to " + email : ""}`,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, role, designation, phone, permissions, status, password } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Member ID is required." }, { status: 400 });
    }

    const updates: Record<string, any> = { updated_at: new Date().toISOString() };
    if (role) updates.role = role;
    if (designation !== undefined) updates.designation = designation;
    if (phone !== undefined) updates.phone = phone;
    if (permissions !== undefined) updates.permissions = permissions;
    if (status) updates.status = status;
    if (password) updates.password = password;

    const { data, error } = await supabase
      .from("team_members")
      .update(updates)
      .eq("id", id)
      .select("id, name, email, role, designation, phone, permissions, status")
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, member: data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Member ID is required." }, { status: 400 });
    }

    const { error } = await supabase.from("team_members").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Member removed from team." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

