"use client";

import React, { useEffect, useRef, useState } from "react";
import framesData from "@/data/hero-frames.json";
import { getVideoBlobUrl } from "@/lib/heroMediaStorage";

interface ScrollFrameHeroProps {
  className?: string;
}

export default function ScrollFrameHero({ className = "" }: ScrollFrameHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const textOverlayRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);

  // Hero Presentation Mode: "frames" (dual scroll frame sequence) or "video" (admin custom background video)
  const [heroMode, setHeroMode] = useState<"frames" | "video">("frames");
  const [desktopVideoSrc, setDesktopVideoSrc] = useState<string>("/hero-desktop.mp4");
  const [mobileVideoSrc, setMobileVideoSrc] = useState<string>("/hero-mobile.mp4");
  const [isDesktopVideoLoaded, setIsDesktopVideoLoaded] = useState<boolean>(false);
  const [isMobileVideoLoaded, setIsMobileVideoLoaded] = useState<boolean>(false);

  // Animation Lerp & Smooth State (running via RAF without React re-renders)
  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const isLoopRunningRef = useRef<boolean>(false);
  const lastFrameTimeRef = useRef<number | null>(null);

  // Active Viewport Mode: "mobile" (9:16 portrait) or "desktop" (16:9 landscape)
  const activeModeRef = useRef<"mobile" | "desktop">("desktop");
  const isLowEndDeviceRef = useRef<boolean>(false);

  // Separate Caches for Desktop and Mobile frame sequences
  const desktopPaths: string[] = framesData.desktop || [];
  const mobilePaths: string[] = framesData.mobile || [];

  const desktopImagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const desktopLoadedRef = useRef<boolean[]>([]);
  const mobileImagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const mobileLoadedRef = useRef<boolean[]>([]);

  const lastRenderedIndexRef = useRef<number>(-1);
  const lastRenderedModeRef = useRef<"desktop" | "mobile" | null>(null);

  const [ready, setReady] = useState(false);

  // Helper: Draw image with cover aspect ratio & crisp scaling
  const renderFrameToCanvas = (
    img: HTMLImageElement,
    canvas: HTMLCanvasElement,
    ctx: CanvasRenderingContext2D
  ) => {
    const isLowEnd = isLowEndDeviceRef.current;
    const isMobile = activeModeRef.current === "mobile";
    const dpr = isMobile || isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;

    if (!img.naturalWidth || !img.naturalHeight || cw <= 0 || ch <= 0) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      renderW = cw;
      renderH = cw / imgRatio;
      offsetX = 0;
      offsetY = (ch - renderH) / 2;
    } else {
      renderH = ch;
      renderW = ch * imgRatio;
      offsetX = (cw - renderW) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
  };

  // Draw frame by exact or nearest index for the active mode
  const drawFrameIndex = (targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    const mode = activeModeRef.current;
    const activePaths = mode === "mobile" ? mobilePaths : desktopPaths;
    const activeImages = mode === "mobile" ? mobileImagesRef.current : desktopImagesRef.current;
    const activeLoaded = mode === "mobile" ? mobileLoadedRef.current : desktopLoadedRef.current;
    const total = activePaths.length;

    if (total === 0) return;

    const clampedIndex = Math.min(total - 1, Math.max(0, targetIndex));
    if (lastRenderedIndexRef.current === clampedIndex && lastRenderedModeRef.current === mode) {
      return;
    }

    let imgToDraw = activeImages[clampedIndex];
    let usedIndex = clampedIndex;

    // Nearest fallback if target frame is still downloading
    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      let bestDist = Infinity;
      let fallbackIndex = -1;
      for (let i = 0; i < total; i++) {
        if (activeLoaded[i] && activeImages[i]) {
          const dist = Math.abs(i - clampedIndex);
          if (dist < bestDist) {
            bestDist = dist;
            fallbackIndex = i;
          }
        }
      }
      if (fallbackIndex >= 0 && activeImages[fallbackIndex]) {
        imgToDraw = activeImages[fallbackIndex];
        usedIndex = fallbackIndex;
      }
    }

    if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
      renderFrameToCanvas(imgToDraw, canvas, ctx);
      lastRenderedIndexRef.current = usedIndex;
      lastRenderedModeRef.current = mode;
    }
  };

  // Intelligent device viewport detection for Desktop, Tablet, and Mobile
  const detectViewportMode = (): "mobile" | "desktop" => {
    if (typeof window === "undefined") return "desktop";
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 1. Mobile Smartphones (< 768px): Exclusively Mobile frames
    if (w < 768) return "mobile";

    // 2. Tablets (768px - 1024px): Select by orientation
    // Portrait tablets benefit from 9:16 vertical frames; Landscape tablets benefit from 16:9 widescreen frames
    if (w < 1024) {
      return h > w ? "mobile" : "desktop";
    }

    // 3. Desktop & Laptops (>= 1024px): Exclusively Desktop frames
    return "desktop";
  };

  // Preload a given sequence in priority bursts followed by background idle loading
  const startSequencePreload = (mode: "desktop" | "mobile") => {
    const isMobile = mode === "mobile";
    const paths = isMobile ? mobilePaths : desktopPaths;
    const images = isMobile ? mobileImagesRef.current : desktopImagesRef.current;
    const loaded = isMobile ? mobileLoadedRef.current : desktopLoadedRef.current;
    const total = paths.length;

    if (total === 0) return;

    // 1. Eagerly load Frame 0 for instant first paint
    if (!images[0]) {
      const firstImg = new Image();
      firstImg.src = paths[0];
      const onFirstLoad = () => {
        images[0] = firstImg;
        loaded[0] = true;
        setReady(true);
        if (activeModeRef.current === mode) {
          drawFrameIndex(0);
        }
      };
      if (firstImg.complete) {
        onFirstLoad();
      } else {
        firstImg.onload = onFirstLoad;
      }
    }

    // 2. Preload initial burst (first 10 frames)
    const burst = Math.min(10, total);
    for (let i = 1; i < burst; i++) {
      if (!images[i]) {
        const img = new Image();
        img.src = paths[i];
        img.onload = () => {
          images[i] = img;
          loaded[i] = true;
          img.decode?.().catch(() => {});
        };
      }
    }

    // 3. Progressive background batch loader
    let batchIndex = burst;
    const batchSize = isMobile ? 12 : 10;

    const loadBatch = () => {
      if (batchIndex >= total) return;
      const end = Math.min(batchIndex + batchSize, total);

      for (let i = batchIndex; i < end; i++) {
        if (!images[i]) {
          const img = new Image();
          img.src = paths[i];
          img.onload = () => {
            images[i] = img;
            loaded[i] = true;
            img.decode?.().catch(() => {});
          };
        }
      }
      batchIndex = end;

      if (batchIndex < total) {
        if ("requestIdleCallback" in window) {
          (window as any).requestIdleCallback(loadBatch, { timeout: 800 });
        } else {
          setTimeout(loadBatch, 80);
        }
      }
    };

    setTimeout(loadBatch, 150);
  };

  // Resize canvas according to device capability and current mode
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const newMode = detectViewportMode();
    const modeChanged = activeModeRef.current !== newMode;
    activeModeRef.current = newMode;

    const isLowEnd =
      newMode === "mobile" ||
      (typeof navigator !== "undefined" &&
        ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
          ((navigator as any).deviceMemory && (navigator as any).deviceMemory <= 4)));

    isLowEndDeviceRef.current = isLowEnd;

    // Start sequence preload if mode switched
    if (modeChanged) {
      startSequencePreload(newMode);
    }

    const dpr = isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = isLowEnd ? "medium" : "high";
      }
    }

    // Re-draw frame for current smoothed progress
    lastRenderedIndexRef.current = -1;
    const activeTotal = newMode === "mobile" ? mobilePaths.length : desktopPaths.length;
    const targetIndex = Math.min(
      activeTotal - 1,
      Math.max(0, Math.round(currentProgressRef.current * (activeTotal - 1)))
    );
    drawFrameIndex(targetIndex);
  };

  // Continuous Lerp Animation Loop: delta-time normalized smoothing across 60Hz-144Hz displays
  const animationLoop = (now: number) => {
    const prevTime = lastFrameTimeRef.current;
    lastFrameTimeRef.current = now;
    const dt = prevTime !== null ? Math.min((now - prevTime) / 1000, 0.05) : 1 / 60;

    const diff = targetProgressRef.current - currentProgressRef.current;
    const isMobile = activeModeRef.current === "mobile";
    const smoothSpeed = isMobile ? 6.5 : 5.0;
    const alpha = 1 - Math.exp(-smoothSpeed * dt);

    if (Math.abs(diff) > 0.0003) {
      currentProgressRef.current += diff * alpha;
    } else {
      currentProgressRef.current = targetProgressRef.current;
    }

    const progress = currentProgressRef.current;
    const activeTotal = isMobile ? mobilePaths.length : desktopPaths.length;

    const targetIndex = Math.min(
      activeTotal - 1,
      Math.max(0, Math.round(progress * (activeTotal - 1)))
    );

    drawFrameIndex(targetIndex);

    // Update typography overlay & parallax smoothly
    if (textOverlayRef.current) {
      const opacity = Math.max(0, Math.min(1, 1 - progress * 3.6));
      const translateY = -progress * 55;
      textOverlayRef.current.style.opacity = opacity.toFixed(3);
      textOverlayRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      textOverlayRef.current.style.pointerEvents = opacity < 0.15 ? "none" : "auto";
    }

    // Update bottom silver scroll progress indicator
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    // Hide scroll cue
    if (scrollCueRef.current) {
      const cueOpacity = Math.max(0, 1 - progress * 12);
      scrollCueRef.current.style.opacity = cueOpacity.toFixed(3);
      scrollCueRef.current.style.pointerEvents = cueOpacity < 0.1 ? "none" : "auto";
    }

    // Stop loop when stationary to preserve 100% idle GPU & CPU
    if (Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0003) {
      rafIdRef.current = requestAnimationFrame(animationLoop);
    } else {
      isLoopRunningRef.current = false;
      lastFrameTimeRef.current = null;
      rafIdRef.current = null;
    }
  };

  const startAnimationLoop = () => {
    if (!isLoopRunningRef.current) {
      isLoopRunningRef.current = true;
      lastFrameTimeRef.current = null;
      rafIdRef.current = requestAnimationFrame(animationLoop);
    }
  };

  // Calculate normalized progress within the dedicated hero container [0, 1]
  const onScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const scrollableDistance = container.offsetHeight - window.innerHeight;

    let progress = 0;
    if (scrollableDistance > 0) {
      progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
    }

    targetProgressRef.current = progress;
    startAnimationLoop();
  };

  useEffect(() => {
    // 1. Initialize image caches
    desktopImagesRef.current = new Array(desktopPaths.length).fill(null);
    desktopLoadedRef.current = new Array(desktopPaths.length).fill(false);
    mobileImagesRef.current = new Array(mobilePaths.length).fill(null);
    mobileLoadedRef.current = new Array(mobilePaths.length).fill(false);

    // 2. Detect initial mode & setup
    const initialMode = detectViewportMode();
    activeModeRef.current = initialMode;

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // 3. Preload active sequence first
    startSequencePreload(initialMode);

    // 4. In idle time, preload opposite sequence so orientation/device swaps are instantaneous
    const idlePreloadOther = setTimeout(() => {
      startSequencePreload(initialMode === "mobile" ? "desktop" : "mobile");
    }, 1200);

    // 5. Sync media configuration with Admin Panel (IndexedDB, LocalStorage, API)
    const syncMediaConfig = async () => {
      try {
        const savedMode = localStorage.getItem("lci_hero_active_mode");
        if (savedMode === "video" || savedMode === "frames") {
          setHeroMode(savedMode);
        }

        const desktopBlob = await getVideoBlobUrl("desktop_blob");
        const mobileBlob = await getVideoBlobUrl("mobile_blob");

        if (desktopBlob) setDesktopVideoSrc(desktopBlob);
        if (mobileBlob) setMobileVideoSrc(mobileBlob);

        const cached = localStorage.getItem("lci_hero_video_config");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.mode) setHeroMode(parsed.mode);
          if (!desktopBlob && parsed.desktopVideo) setDesktopVideoSrc(parsed.desktopVideo);
          if (!mobileBlob && parsed.mobileVideo) setMobileVideoSrc(parsed.mobileVideo);
        }

        fetch("/api/hero-video")
          .then((res) => res.json())
          .then(async (data) => {
            const hasDBlob = await getVideoBlobUrl("desktop_blob");
            const hasMBlob = await getVideoBlobUrl("mobile_blob");
            if (!hasDBlob && data.desktopVideo) setDesktopVideoSrc(data.desktopVideo);
            if (!hasMBlob && data.mobileVideo) setMobileVideoSrc(data.mobileVideo);
            if (data.mode && !savedMode) setHeroMode(data.mode);
          })
          .catch(() => {});
      } catch (e) {
        console.warn("Could not sync hero video configuration:", e);
      }
    };

    syncMediaConfig();

    // 6. Real-time Listeners across tabs & DOM
    const handleCustomUpdate = async (e: any) => {
      const detail = e.detail;
      if (detail?.mode) setHeroMode(detail.mode);
      if (detail?.desktopVideo) setDesktopVideoSrc(detail.desktopVideo);
      if (detail?.mobileVideo) setMobileVideoSrc(detail.mobileVideo);
      if (detail?.hasDesktopBlob) {
        const b = await getVideoBlobUrl("desktop_blob");
        if (b) setDesktopVideoSrc(b);
      }
      if (detail?.hasMobileBlob) {
        const b = await getVideoBlobUrl("mobile_blob");
        if (b) setMobileVideoSrc(b);
      }
    };
    window.addEventListener("heroVideoUpdated", handleCustomUpdate);

    let bc: BroadcastChannel | null = null;
    try {
      if ("BroadcastChannel" in window) {
        bc = new BroadcastChannel("lci_hero_video_channel");
        bc.onmessage = async (ev) => {
          const detail = ev.data;
          if (detail?.mode) setHeroMode(detail.mode);
          if (detail?.desktopVideo) setDesktopVideoSrc(detail.desktopVideo);
          if (detail?.mobileVideo) setMobileVideoSrc(detail.mobileVideo);
          if (detail?.hasDesktopBlob) {
            const b = await getVideoBlobUrl("desktop_blob");
            if (b) setDesktopVideoSrc(b);
          }
          if (detail?.hasMobileBlob) {
            const b = await getVideoBlobUrl("mobile_blob");
            if (b) setMobileVideoSrc(b);
          }
        };
      }
    } catch {}

    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === "lci_hero_video_config" ||
        e.key === "lci_hero_video_timestamp" ||
        e.key === "lci_hero_active_mode"
      ) {
        syncMediaConfig();
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      clearTimeout(idlePreloadOther);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("heroVideoUpdated", handleCustomUpdate);
      window.removeEventListener("storage", handleStorage);
      if (bc) bc.close();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      isLoopRunningRef.current = false;
      lastFrameTimeRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[650vh] md:h-[750vh] bg-[#2A0C1B] ${className}`}
      id="hero-scroll-container"
    >
      {/* Pinned Sticky Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Hardware-accelerated Canvas with crisp luxury contrast (Visible in frames mode) */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none will-change-transform transition-opacity duration-500 ${
            heroMode === "video" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            filter: "brightness(1.08) contrast(1.06) saturate(1.04)",
          }}
        />

        {/* Video Mode: Desktop 16:9 Landscape Video */}
        {heroMode === "video" && (
          <video
            ref={desktopVideoRef}
            key={`desktop-${desktopVideoSrc}`}
            src={desktopVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={`hidden md:block absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-700 ${
              isDesktopVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{
              filter: "brightness(1.22) contrast(1.06) saturate(1.04)",
            }}
            onLoadedData={() => setIsDesktopVideoLoaded(true)}
          />
        )}

        {/* Video Mode: Mobile 9:16 Portrait Video */}
        {heroMode === "video" && (
          <video
            ref={mobileVideoRef}
            key={`mobile-${mobileVideoSrc}`}
            src={mobileVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={`block md:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-700 ${
              isMobileVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{
              filter: "brightness(1.22) contrast(1.06) saturate(1.04)",
            }}
            onLoadedData={() => setIsMobileVideoLoaded(true)}
          />
        )}

        {/* Black Cherry, Carousel Pink & Perfect Rose ambient gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0C1B]/88 via-[#2A0C1B]/42 to-transparent pointer-events-none z-[2]" />
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#2A0C1B]/80 to-transparent pointer-events-none z-[2]" />
        <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[#2A0C1B] via-[#2A0C1B]/60 to-transparent pointer-events-none z-[2]" />

        {/* Ambient Black Cherry & Perfect Rose studio aura */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(190,44,85,0.16)_0%,transparent_60%),radial-gradient(circle_at_75%_30%,rgba(255,224,235,0.09)_0%,transparent_55%)] pointer-events-none z-[2]" />

        {/* Foreground Content Container with Fluid Responsive Padding & Layout */}
        <div
          ref={textOverlayRef}
          className="relative z-10 max-w-container-max mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 w-full pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 will-change-transform"
          style={{ transition: "opacity 0.2s ease-out" }}
        >
          <div className="max-w-4xl flex flex-col items-start text-left z-10">
            {/* Main Carousel Pink & Rose Metallic Heading */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[68px] leading-[1.12] mb-4 sm:mb-6 font-bold tracking-[0.02em] select-none uppercase bg-gradient-to-r from-[#FFFFFF] via-[#FFE0EB] to-[#FF6B96] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] animate-fade-up">
              BUY VERIFIED <br className="hidden xs:inline" />
              LUXURY CARS <br className="hidden xs:inline" />
              DIRECTLY FROM OWNERS
            </h1>

            {/* Subtitles in Crisp Carousel Pink Small Caps */}
            <div className="font-label-caps tracking-[0.16em] mb-8 sm:mb-10 flex flex-col gap-1.5 sm:gap-2 select-none uppercase text-[#FFE0EB] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] animate-fade-up">
              <p className="text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.16em]">
                SAVE LAKHS. NO DEALER MARGINS.
              </p>
              <p className="text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.16em]">
                250+ POINT VERIFIED • OWNER DIRECT.
              </p>
            </div>

            {/* Two Action Buttons (Perfect Rose CTA primary, Black Cherry & Carousel Pink secondary) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-5 mb-10 sm:mb-14 w-full sm:w-auto animate-fade-up">
              <a href="/browse" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-label-caps text-xs font-black tracking-[0.18em] px-8 sm:px-10 py-3.5 sm:py-4.5 rounded-full hover:brightness-110 hover:shadow-[0_0_30px_rgba(190,44,85,0.6)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer uppercase shadow-xl whitespace-nowrap text-center">
                  EXPLORE COLLECTION
                </button>
              </a>
              <a href="/sell" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-[#2A0C1B]/85 backdrop-blur-md border border-[#FFE0EB]/45 text-[#FFE0EB] hover:bg-[#BE2C55] hover:border-[#BE2C55] hover:-translate-y-0.5 font-label-caps text-xs font-bold tracking-[0.18em] px-8 sm:px-10 py-3.5 sm:py-4.5 rounded-full transition-all duration-300 cursor-pointer uppercase shadow-lg whitespace-nowrap text-center">
                  SELL YOUR CAR
                </button>
              </a>
            </div>

            {/* Trust Statistics Bar (2x2 grid on mobile, 4 columns on md+) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-10 pt-6 sm:pt-10 border-t border-[#FFE0EB]/25 w-full animate-fade-in">
              <div className="flex flex-col">
                <span className="font-light text-[#FF6B96] text-2xl sm:text-4xl lg:text-5xl tracking-tight drop-shadow-sm font-semibold">100+</span>
                <span className="font-label-caps text-[8px] sm:text-[9px] md:text-[10px] text-[#FFE0EB] mt-1 sm:mt-2 tracking-widest font-bold uppercase">
                  VERIFIED CARS
                </span>
              </div>
              <div className="flex flex-col md:border-l md:border-[#FFE0EB]/25 md:pl-8 lg:pl-10">
                <span className="font-light text-[#FF6B96] text-2xl sm:text-4xl lg:text-5xl tracking-tight drop-shadow-sm font-semibold">100+</span>
                <span className="font-label-caps text-[8px] sm:text-[9px] md:text-[10px] text-[#FFE0EB] mt-1 sm:mt-2 tracking-widest font-bold uppercase">
                  CARS SOLD
                </span>
              </div>
              <div className="flex flex-col md:border-l md:border-[#FFE0EB]/25 md:pl-8 lg:pl-10">
                <span className="font-light text-[#FF6B96] text-2xl sm:text-4xl lg:text-5xl tracking-tight drop-shadow-sm font-semibold">500+</span>
                <span className="font-label-caps text-[8px] sm:text-[9px] md:text-[10px] text-[#FFE0EB] mt-1 sm:mt-2 tracking-widest font-bold uppercase">
                  RELATIONSHIPS
                </span>
              </div>
              <div className="flex flex-col md:border-l md:border-[#FFE0EB]/25 md:pl-8 lg:pl-10">
                <span className="font-light text-[#FF6B96] text-2xl sm:text-4xl lg:text-5xl tracking-tight drop-shadow-sm font-semibold">50+</span>
                <span className="font-label-caps text-[8px] sm:text-[9px] md:text-[10px] text-[#FFE0EB] mt-1 sm:mt-2 tracking-widest font-bold uppercase">
                  LUXURY BRANDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Exploration Cue Indicator */}
        <div
          ref={scrollCueRef}
          className="hidden sm:flex absolute bottom-8 right-6 sm:right-8 lg:bottom-12 lg:right-12 z-10 items-center gap-3 select-none pointer-events-none transition-opacity duration-300"
        >
          <div className="flex flex-col items-end">
            <span className="font-label-caps text-[10px] tracking-[0.25em] text-[#FF6B96] uppercase font-bold">
              {heroMode === "video" ? "SCROLL TO EXPLORE" : "SCROLL TO ANIMATE"}
            </span>
            <span className="text-[9px] text-[#FFE0EB] tracking-widest uppercase font-semibold">
              {heroMode === "video" ? "LUXURY MARKETPLACE" : "FRAME SEQUENCE"}
            </span>
          </div>
          <div className="w-5 h-8 border border-[#FFE0EB]/50 rounded-full flex justify-center p-1 bg-[#2A0C1B]/85 shadow-sm">
            <div className="w-1 h-2 bg-[#BE2C55] rounded-full animate-bounce" />
          </div>
        </div>

        {/* Cinematic Scroll Progress Bar at very bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4D1933] z-[3]">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#FFE0EB] via-[#BE2C55] to-[#981D41] origin-left will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}

