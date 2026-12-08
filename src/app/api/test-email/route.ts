import { NextResponse } from "next/server";
import { sendTestEmail } from "@/lib/emailService";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const recipient = body.recipient || "luxurycarindia06@gmail.com";
    const result = await sendTestEmail(recipient);

    if (result.success) {
      return NextResponse.json({ success: true, message: `Test email sent successfully to ${recipient}!` });
    } else {
      return NextResponse.json(
        { success: false, error: result.error || "Failed to send email" },
        { status: 500 }
      );
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Internal error" },
      { status: 500 }
    );
  }
}

