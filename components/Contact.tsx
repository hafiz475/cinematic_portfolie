"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  Globe,
  Mail,
  ExternalLink,
} from "lucide-react";

const socialLinks = [
  { name: "Instagram", icon: AtSign, href: "#" },
  { name: "LinkedIn", icon: Globe, href: "#" },
  { name: "Behance", icon: ExternalLink, href: "#" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder — no backend
    alert("Thanks for reaching out! (This is a demo)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster=""
      >
        {/* VIDEO_URL_PLACEHOLDER — replace with actual video */}
        <source src="/contact-bg.mp4" type="video/mp4" />
      </video>

      {/* Warm Cream Overlay */}
      <div className="video-warm-overlay" />

      {/* Fine Grain Noise SVG Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
        aria-hidden="true"
        style={{ opacity: 0.04, mixBlendMode: "multiply" }}
      >
        <filter id="contactNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.7"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#contactNoise)" />
      </svg>

      {/* Contact Card */}
      <motion.div
        className="relative z-10 w-full max-w-xl mx-4"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div
          className="glass-card p-8 md:p-12"
          style={{ borderRadius: "40px" }}
        >
          {/* Label */}
          <span className="label-tag block mb-4">let&apos;s talk</span>

          {/* Headline */}
          <h2
            className="display-headline mb-8"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              lineHeight: 1.1,
            }}
          >
            Have a project
            <br />
            in mind?
          </h2>

          {/* Contact Info */}
          <div className="mb-8">
            <a
              href="mailto:hello@elaravoss.com"
              className="inline-flex items-center gap-2 text-sm transition-colors duration-300 group"
              style={{
                fontFamily: "var(--font-body)",
                color: "#39402B",
                fontWeight: 400,
              }}
            >
              <Mail size={16} className="text-moss" />
              <span className="group-hover:text-moss transition-colors">
                hello@elaravoss.com
              </span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                aria-label={link.name}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300"
                style={{
                  background: "rgba(234, 228, 216, 0.8)",
                  color: "#39402B",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#39402B";
                  e.currentTarget.style.color = "#F3EFE7";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "rgba(234, 228, 216, 0.8)";
                  e.currentTarget.style.color = "#39402B";
                }}
              >
                <link.icon size={16} />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div
            className="w-full h-[1px] mb-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, #8C887E40, transparent)",
            }}
          />

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your name"
                className="contact-input"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                id="contact-name"
                required
              />
              <input
                type="email"
                placeholder="Your email"
                className="contact-input"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                id="contact-email"
                required
              />
            </div>
            <textarea
              placeholder="Tell me about your project..."
              className="contact-input resize-none"
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              id="contact-message"
              required
              style={{ borderRadius: "20px" }}
            />
            <button type="submit" className="cta-button mt-2" id="contact-submit">
              <span>Send Message</span>
              <span className="icon-circle">
                <ArrowRight size={14} />
              </span>
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
