"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import FloatingCard from "./FloatingCard";
import {
  preloadFrameSequence,
  drawFrameToCanvas,
  getActLabel,
  type FrameSequenceResult,
} from "@/lib/frameSequence";
import { ChevronDown, ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollToPlugin);

/* ─── Card Data ─── */
const cardData = [
  {
    width: "180px",
    height: "220px",
    positionClasses: "top-[6%] left-[3%]",
    borderRadius: "28px",
    accentColor: "olive",
    label: "typography",
    title: "Serif Explorations",
    description: "High-contrast editorial forms",
  },
  {
    width: "140px",
    height: "140px",
    positionClasses: "top-[4%] right-[4%]",
    borderRadius: "9999px",
    accentColor: "moss",
    label: "identity",
    title: "Brand Systems",
    hideClass: "hide-tablet",
  },
  {
    width: "220px",
    height: "120px",
    positionClasses: "top-[38%] left-[2%]",
    borderRadius: "32px",
    accentColor: "blush",
    label: "motion",
    title: "Organic Motion",
    description: "Nature-driven animation",
  },
  {
    width: "160px",
    height: "200px",
    positionClasses: "top-[32%] right-[2%]",
    borderRadius: "40px",
    accentColor: "stone",
    label: "direction",
    title: "Art Direction",
    description: "Visual narrative craft",
  },
  {
    width: "200px",
    height: "90px",
    positionClasses: "bottom-[28%] left-[4%]",
    borderRadius: "9999px",
    accentColor: "moss",
    label: "texture",
    title: "Material Study",
    hideClass: "hide-mobile",
  },
  {
    width: "130px",
    height: "170px",
    positionClasses: "bottom-[14%] right-[3%]",
    borderRadius: "24px",
    accentColor: "olive",
    label: "space",
    title: "Spatial Design",
    hideClass: "hide-mobile",
  },
  {
    width: "100px",
    height: "100px",
    positionClasses: "top-[14%] right-[18%]",
    borderRadius: "32px",
    accentColor: "blush",
    label: "color",
    title: "Palette",
    hideClass: "hide-tablet",
  },
  {
    width: "240px",
    height: "140px",
    positionClasses: "bottom-[4%] left-[50%] -translate-x-1/2",
    borderRadius: "36px",
    accentColor: "stone",
    label: "editorial",
    title: "Print & Digital",
    description: "Cross-medium storytelling",
  },
];

/* ─── Frame Sequence Config ─── */
const FRAME_CONFIG = {
  actOnePath: "/frames/act-one",
  actOneCount: 300,
  actTwoPath: "/frames/act-two",
  actTwoCount: 300,
  actThreePath: "/frames/act-three",
  actThreeCount: 277,
  filePrefix: "ezgif-frame-",
  fileExtension: "png",
};

const TOTAL_FRAMES =
  FRAME_CONFIG.actOneCount +
  FRAME_CONFIG.actTwoCount +
  FRAME_CONFIG.actThreeCount;

// Scroll height per act, proportional to frame count
const VH_PER_FRAME = 500 / TOTAL_FRAMES;
const SCROLL_HEIGHT_VH = TOTAL_FRAMES * VH_PER_FRAME; // ≈ 500vh

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const framesRef = useRef<FrameSequenceResult | null>(null);
  const currentFrameRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [chapterLabel, setChapterLabel] = useState("");
  const [showChapter, setShowChapter] = useState(false);
  const chapterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevActRef = useRef<number>(1);

  /* ─── Canvas Resize ─── */
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctxRef.current = canvas.getContext("2d");
    if (ctxRef.current) {
      ctxRef.current.scale(dpr, dpr);
    }
    // Redraw current frame
    if (framesRef.current && ctxRef.current) {
      const frame =
        framesRef.current.frames[currentFrameRef.current];
      if (frame) {
        drawFrameToCanvas(
          ctxRef.current,
          frame,
          window.innerWidth,
          window.innerHeight
        );
      }
    }
  }, []);

  /* ─── Draw Frame ─── */
  const drawFrame = useCallback((index: number) => {
    if (!framesRef.current || !ctxRef.current) return;
    const frame = framesRef.current.frames[index];
    if (!frame) return;
    drawFrameToCanvas(
      ctxRef.current,
      frame,
      window.innerWidth,
      window.innerHeight
    );
    currentFrameRef.current = index;
  }, []);

  /* ─── Scroll Handler ─── */
  const handleScroll = useCallback(() => {
    if (!framesRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const containerTop = -rect.top;
    const maxScroll = container.scrollHeight - window.innerHeight;

    if (maxScroll <= 0) return;

    const scrollFraction = Math.max(0, Math.min(1, containerTop / maxScroll));
    const frameIndex = Math.min(
      Math.floor(scrollFraction * (framesRef.current.totalFrames - 1)),
      framesRef.current.totalFrames - 1
    );

    // Chapter transition detection
    const { act, label } = getActLabel(
      frameIndex,
      framesRef.current.actTwoStart,
      framesRef.current.actThreeStart
    );

    if (act !== prevActRef.current) {
      prevActRef.current = act;
      setChapterLabel(label);
      setShowChapter(true);
      if (chapterTimerRef.current) clearTimeout(chapterTimerRef.current);
      chapterTimerRef.current = setTimeout(() => {
        setShowChapter(false);
      }, 1500);
    }

    requestAnimationFrame(() => drawFrame(frameIndex));
  }, [drawFrame]);

  /* ─── Mouse Parallax ─── */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseRef.current = { x, y };

    const canvas = canvasRef.current;
    if (canvas) {
      gsap.to(canvas, {
        x: -x * 12,
        y: -y * 8,
        duration: 0.8,
        ease: "power2.out",
      });
    }
  }, []);

  /* ─── Skip to Contact ─── */
  const scrollToContact = useCallback(() => {
    gsap.to(window, {
      scrollTo: { y: "#contact-section", offsetY: 0 },
      duration: 1.5,
      ease: "power3.inOut",
    });
  }, []);

  /* ─── Init ─── */
  useEffect(() => {
    resizeCanvas();

    // Preload frames
    preloadFrameSequence(FRAME_CONFIG, (loaded, total) => {
      setLoadProgress(Math.round((loaded / total) * 100));
    }).then((result) => {
      framesRef.current = result;
      setIsLoaded(true);
      // Draw first frame
      drawFrame(0);
    });

    // Event listeners
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      if (chapterTimerRef.current) clearTimeout(chapterTimerRef.current);
    };
  }, [resizeCanvas, handleScroll, handleMouseMove, drawFrame]);

  return (
    <>
      {/* ─── Loading Screen ─── */}
      <div className={`loading-overlay ${isLoaded ? "loaded" : ""}`}>
        <div className="loading-percentage">{loadProgress}%</div>
        <div className="loading-label">loading experience</div>
        <div
          className="mt-6 h-[2px] bg-stone/20 rounded-full overflow-hidden"
          style={{ width: "clamp(160px, 30vw, 280px)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${loadProgress}%`,
              background:
                "linear-gradient(90deg, #39402B, #7C8A5A)",
            }}
          />
        </div>
      </div>

      {/* ─── Hero Container ─── */}
      <section
        ref={containerRef}
        id="hero-section"
        className="relative"
        style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
      >
        {/* Sticky Viewport */}
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-paper">
          {/* Corner Label */}
          <div className="absolute top-6 left-6 z-30">
            <span className="label-tag">portfolio — 2026</span>
          </div>

          {/* Display Headline (overlapping top edge of canvas) */}
          <div className="absolute top-[8%] left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
            <h1
              className="display-headline text-center"
              style={{
                fontSize: "clamp(3rem, 10vw, 8vw)",
                opacity: 0.12,
              }}
            >
              organi<span className="blur-letter">c</span>
            </h1>
          </div>

          {/* Canvas */}
          <div className="absolute inset-[3%] lg:inset-[5%] rounded-[2rem] overflow-hidden z-[5]">
            <canvas
              ref={canvasRef}
              className="w-full h-full"
              style={{
                transform: "scale(1.05)",
                transformOrigin: "center center",
              }}
            />
          </div>

          {/* Paper background visible in negative space around canvas */}
          <div className="absolute inset-0 bg-paper -z-0" />

          {/* Floating Cards */}
          {cardData.map((card, i) => (
            <FloatingCard key={i} index={i} {...card} />
          ))}

          {/* Chapter Label */}
          <div
            className={`chapter-label ${showChapter ? "visible" : ""}`}
          >
            {chapterLabel}
          </div>

          {/* Scroll Indicator */}
          {isLoaded && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 animate-pulse">
              <span
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{
                  fontFamily: "var(--font-accent)",
                  fontStyle: "italic",
                  color: "#8C887E",
                }}
              >
                scroll
              </span>
              <ChevronDown size={16} color="#8C887E" />
            </div>
          )}
        </div>
      </section>

      {/* ─── Skip to Contact Button ─── */}
      <button
        onClick={scrollToContact}
        className="skip-button"
        aria-label="Skip to contact section"
      >
        <ArrowDown size={14} />
        <span>Contact</span>
      </button>

      {/* Noise Overlay (global grain texture) */}
      <svg className="noise-overlay fixed inset-0 w-full h-full pointer-events-none z-[60]" aria-hidden="true">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </>
  );
}
