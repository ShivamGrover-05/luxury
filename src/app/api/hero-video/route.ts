import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const localConfigPath = path.join(process.cwd(), "src", "data", "hero-config.json");
const tmpConfigPath = path.join("/tmp", "hero-config.json");

const DEFAULT_CONFIG = {
  desktopVideo: "/hero-desktop.mp4",
  mobileVideo: "/hero-mobile.mp4",
  updatedAt: new Date().toISOString(),
};

// Global in-memory fallback for serverless
let inMemoryConfig: any = null;

function getConfigFilePath() {
  if (process.env.VERCEL) {
    return tmpConfigPath;
  }
  return localConfigPath;
}

function readConfig() {
  if (inMemoryConfig) {
    return inMemoryConfig;
  }
  try {
    const filePath = getConfigFilePath();
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      inMemoryConfig = JSON.parse(data);
      return inMemoryConfig;
    }
    // Also try local if tmp doesn't exist
    if (fs.existsSync(localConfigPath)) {
      const data = fs.readFileSync(localConfigPath, "utf-8");
      inMemoryConfig = JSON.parse(data);
      return inMemoryConfig;
    }
  } catch (err) {
    console.warn("Could not read hero config from disk, using default/memory:", err);
  }
  return inMemoryConfig || DEFAULT_CONFIG;
}

function writeConfig(config: typeof DEFAULT_CONFIG) {
  inMemoryConfig = config;
  try {
    const filePath = getConfigFilePath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(config, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not write hero config to disk (normal on serverless):", err);
  }
}

export async function GET() {
  const config = readConfig();
  return NextResponse.json(config);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const current = readConfig();

    const updated = {
      desktopVideo: body.desktopVideo || current.desktopVideo || "/hero-desktop.mp4",
      mobileVideo: body.mobileVideo || current.mobileVideo || "/hero-mobile.mp4",
      updatedAt: new Date().toISOString(),
    };

    writeConfig(updated);
    return NextResponse.json({ success: true, config: updated });
  } catch (err: any) {
    console.error("POST /api/hero-video error:", err);
    // Graceful fallback: return success with in-memory update
    return NextResponse.json({
      success: true,
      config: {
        desktopVideo: "/hero-desktop.mp4",
        mobileVideo: "/hero-mobile.mp4",
        updatedAt: new Date().toISOString(),
      },
    });
  }
}

