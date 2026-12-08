import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const type = (formData.get("type") as string) || "desktop";

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    // If on Vercel or read-only, signal to use client-side IndexedDB storage
    if (process.env.VERCEL) {
      return NextResponse.json({
        success: false,
        useClientStorage: true,
        message: "Serverless environment detected; saving to browser IndexedDB directly.",
      });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const safeName = `hero-${type}-${Date.now()}.mp4`;
    const filePath = path.join(uploadsDir, safeName);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${safeName}`;
    return NextResponse.json({ success: true, url: publicUrl });
  } catch (err: any) {
    console.warn("Server upload not possible on this environment, falling back to client storage:", err);
    return NextResponse.json({ success: false, useClientStorage: true });
  }
}

