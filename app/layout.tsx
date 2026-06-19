import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elara Voss — Creative Director & Visual Storyteller",
  description:
    "Portfolio of Elara Voss. Cinematic, scroll-driven visual storytelling at the intersection of design, nature, and organic motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
