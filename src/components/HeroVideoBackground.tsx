"use client";

import React, { useState, useEffect, useRef } from "react";
import { getVideoBlobUrl } from "@/lib/heroMediaStorage";

export default function HeroVideoBackground() {
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);

  const [desktopSrc, setDesktopSrc] = useState<string>("/hero-desktop.mp4");
  const [mobileSrc, setMobileSrc] = useState<string>("/hero-mobile.mp4");

  const loadCurrentVideos = async () => {
    // 1. Check IndexedDB for any uploaded video blobs first
    try {
      const desktopBlob = await getVideoBlobUrl("desktop_blob");
      if (desktopBlob) {
        setDesktopSrc(desktopBlob);
      } else {
        const cached = localStorage.getItem("lci_hero_video_config");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.desktopVideo) setDesktopSrc(parsed.desktopVideo);
        }
      }

      const mobileBlob = await getVideoBlobUrl("mobile_blob");
      if (mobileBlob) {
        setMobileSrc(mobileBlob);
      } else {
        const cached = localStorage.getItem("lci_hero_video_config");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.mobileVideo) setMobileSrc(parsed.mobileVideo);
        }
      }
    } catch {}

    // 2. Query server API if neither was custom
    fetch("/api/hero-video")
      .then((res) => res.json())
      .then(async (data) => {
        const desktopBlob = await getVideoBlobUrl("desktop_blob");
        const mobileBlob = await getVideoBlobUrl("mobile_blob");
        if (!desktopBlob && data.desktopVideo) setDesktopSrc(data.desktopVideo);
        if (!mobileBlob && data.mobileVideo) setMobileSrc(data.mobileVideo);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadCurrentVideos();

    // 3. Listen for live updates emitted by Admin Panel
    const handleCustomUpdate = async (e: any) => {
      if (e.detail?.desktopBlobUrl) {
        setDesktopSrc(e.detail.desktopBlobUrl);
      } else if (e.detail?.desktopVideo) {
        setDesktopSrc(e.detail.desktopVideo);
      }

      if (e.detail?.mobileBlobUrl) {
        setMobileSrc(e.detail.mobileBlobUrl);
      } else if (e.detail?.mobileVideo) {
        setMobileSrc(e.detail.mobileVideo);
      }
    };

    window.addEventListener("heroVideoUpdated", handleCustomUpdate);

    // 4. BroadcastChannel across different browser tabs
    let bc: BroadcastChannel | null = null;
    try {
      if ("BroadcastChannel" in window) {
        bc = new BroadcastChannel("lci_hero_video_channel");
        bc.onmessage = () => {
          loadCurrentVideos();
        };
      }
    } catch {}

    // 5. LocalStorage event across tabs
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "lci_hero_video_timestamp" || e.key === "lci_hero_video_config") {
        loadCurrentVideos();
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("heroVideoUpdated", handleCustomUpdate);
      window.removeEventListener("storage", handleStorage);
      if (bc) bc.close();
    };
  }, []);

  useEffect(() => {
    if (desktopVideoRef.current) {
      desktopVideoRef.current.load();
      desktopVideoRef.current.play().catch(() => {});
    }
  }, [desktopSrc]);

  useEffect(() => {
    if (mobileVideoRef.current) {
      mobileVideoRef.current.load();
      mobileVideoRef.current.play().catch(() => {});
    }
  }, [mobileSrc]);

  useEffect(() => {
    const playCurrentVideo = () => {
      const isDesktop = window.innerWidth >= 768;
      const target = isDesktop ? desktopVideoRef.current : mobileVideoRef.current;
      const other = isDesktop ? mobileVideoRef.current : desktopVideoRef.current;

      if (other && !other.paused) {
        other.pause();
      }

      if (target) {
        target.muted = true;
        const playPromise = target.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }
    };

    playCurrentVideo();
    window.addEventListener("resize", playCurrentVideo);
    return () => window.removeEventListener("resize", playCurrentVideo);
  }, [desktopSrc, mobileSrc]);

  return (
    <div className="absolute inset-0 z-0 bg-[#2A0C1B] overflow-hidden">
      {/* Desktop Video (Screen width >= 768px) */}
      <video
        ref={desktopVideoRef}
        key={desktopSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="hidden md:block w-full h-full object-cover select-none pointer-events-none scale-105 brightness-[1.08] contrast-[1.05]"
        src={desktopSrc}
      />

      {/* Mobile Video (Screen width < 768px) */}
      <video
        ref={mobileVideoRef}
        key={mobileSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="block md:hidden w-full h-full object-cover select-none pointer-events-none brightness-[1.08] contrast-[1.05]"
        src={mobileSrc}
      />

      {/* Black Cherry, Carousel Pink & Perfect Rose soft gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2A0C1B]/85 via-[#2A0C1B]/40 to-transparent pointer-events-none z-[1]" />
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#2A0C1B]/80 to-transparent pointer-events-none z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#2A0C1B] via-[#2A0C1B]/50 to-transparent pointer-events-none z-[1]" />

      {/* Subtle Perfect Rose & Carousel Pink ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(190,44,85,0.16)_0%,transparent_55%),radial-gradient(circle_at_75%_65%,rgba(255,224,235,0.08)_0%,transparent_55%)] pointer-events-none z-[1]" />
    </div>
  );
}

