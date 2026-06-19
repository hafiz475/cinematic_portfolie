"use client";

import React from "react";
import { motion } from "framer-motion";

export interface FloatingCardProps {
  /** Card index (0-based), used for stagger delay & number tag */
  index: number;
  /** Card width */
  width: string;
  /** Card height */
  height: string;
  /** Absolute positioning classes (e.g. "top-[5%] left-[3%]") */
  positionClasses: string;
  /** Border-radius override (e.g. "24px", "32px", "40px", "9999px") */
  borderRadius?: string;
  /** Accent color for top border (olive, moss, blush, stone) */
  accentColor: string;
  /** Small italic label (e.g. "typography", "motion") */
  label: string;
  /** Card title */
  title: string;
  /** Optional description text */
  description?: string;
  /** Extra classes to hide on smaller screens */
  hideClass?: string;
}

const accentColorMap: Record<string, string> = {
  olive: "#39402B",
  moss: "#7C8A5A",
  blush: "#D9A8A0",
  stone: "#8C887E",
};

export default function FloatingCard({
  index,
  width,
  height,
  positionClasses,
  borderRadius = "28px",
  accentColor,
  label,
  title,
  description,
  hideClass = "",
}: FloatingCardProps) {
  const accent = accentColorMap[accentColor] || accentColor;
  const numberTag = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      className={`absolute z-20 ${positionClasses} ${hideClass}`}
      style={{ width, height }}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="glass-card glass-card-hover w-full h-full p-4 flex flex-col justify-between cursor-default overflow-hidden"
        style={{
          borderRadius,
          borderTop: `2px solid ${accent}`,
        }}
        whileHover={{
          y: -4,
          transition: { duration: 0.2, ease: "easeOut" },
        }}
      >
        {/* Top: label + number */}
        <div className="flex items-start justify-between">
          <span
            className="label-tag block"
            style={{ fontSize: "10px", letterSpacing: "0.2em" }}
          >
            {label}
          </span>
          <span
            className="text-xs font-light"
            style={{
              fontFamily: "var(--font-body)",
              color: accentColorMap.moss,
            }}
          >
            {numberTag}
          </span>
        </div>

        {/* Accent dot */}
        <div
          className="w-1.5 h-1.5 rounded-full mt-2 mb-1"
          style={{ background: accent }}
        />

        {/* Title */}
        <h3
          className="text-base lg:text-lg leading-snug"
          style={{
            fontFamily: "var(--font-display)",
            color: "#1B1B14",
            fontWeight: 400,
          }}
        >
          {title}
        </h3>

        {/* Description (optional) */}
        {description && (
          <p
            className="text-xs leading-relaxed mt-1"
            style={{
              fontFamily: "var(--font-body)",
              color: "#8C887E",
              fontWeight: 300,
            }}
          >
            {description}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
