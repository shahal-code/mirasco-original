import { Layers, Wind, Palette, Maximize, Sparkles } from "lucide-react";
import React from "react";

export interface StageMaterial {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const stageMaterials: StageMaterial[] = [
  {
    title: "Imperial Velvet",
    desc: "A timeless classic for royal stage designs. Our heavy-duty velvet provides deep, light-absorbing textures that create a sense of grand cinematic depth.",
    icon: React.createElement(Layers, { className: "w-6 h-6" }),
  },
  {
    title: "Celestial Silks",
    desc: "Ethereal and flowy, these silks are perfect for ceiling drapes and backdrop layering, catching stage lights with a soft, pearlescent glow.",
    icon: React.createElement(Wind, { className: "w-6 h-6" }),
  },
  {
    title: "Architectural Scuba",
    desc: "Precision-engineered for modern, minimalist stage shapes. This thick, wrinkle-free fabric is ideal for structural wraps and geometric designs.",
    icon: React.createElement(Maximize, { className: "w-6 h-6" }),
  },
  {
    title: "Enchanted Tulle",
    desc: "Intricate layering for romantic and vintage-inspired designs. Our tulle adds a dreamlike, airy quality to the most intimate celebrations.",
    icon: React.createElement(Sparkles, { className: "w-6 h-6" }),
  }
];
