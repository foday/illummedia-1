import React from "react";
import { ActiveSection } from "../types";

interface LogoProps {
  activeSection: ActiveSection;
}

export default function LogoWithLightbulb({ activeSection }: LogoProps) {
  // Map sections to exact glowing hex codes representing professional, elegant hues
  const getColor = () => {
    switch (activeSection) {
      case "understand":
        return "#f59e0b"; // Golden amber (Yellow, not heavy yellow)
      case "collaborate":
        return "#ea580c"; // Warm compliance orange (not heavy orange)
      case "about":
        return "#3b82f6"; // Brilliant digital blue
      case "contact":
        return "#10b981"; // Fresh emerald green
      case "faq":
        return "#8b5cf6"; // Modern violet
      default:
        return "#22d3ee"; // High-tech cyan
    }
  };

  const currentColor = getColor();

  return (
    <a href="#hero" className="flex items-center gap-1.5 group select-none cursor-pointer">
      {/* Custom integrated 'i' + bulb SVG icon */}
      <div className="relative w-8 h-8 flex items-center justify-center transition-transform hover:scale-110 duration-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          className="w-full h-full fill-none stroke-current"
          style={{ color: currentColor, transition: "color 0.5s ease" }}
        >
          {/* Subtle bulb background glow */}
          <circle
            cx="50"
            cy="36"
            r="16"
            className="fill-current opacity-15 blur-xs transition-all duration-500"
          />

          {/* Lightbulb glass globe (The tittle above 'i') */}
          <path
            d="M50 20 C40 20, 36 28, 36 38 C36 45, 41 50, 44 54 L44 60 C44 62, 46 64, 48 64 L52 64 C54 64, 56 62, 56 60 L56 54 C59 50, 64 45, 64 38 C64 28, 60 20, 50 20 Z"
            strokeWidth="5"
            strokeLinejoin="round"
            className="stroke-current fill-current/10"
          />
          
          {/* Filament threads inside the bulb */}
          <path
            d="M45 38 L48 32 L52 32 L55 38"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="stroke-current opacity-90"
          />

          {/* Integrator neck: Tapers and merges the bulb with the stem */}
          <path
            d="M48 64 L48 70 L52 70 L52 64"
            strokeWidth="5"
            strokeLinecap="round"
            className="stroke-current"
          />

          {/* Vertical stem of the lette 'i' */}
          <rect
            x="47"
            y="70"
            width="6"
            height="18"
            rx="3"
            strokeWidth="1"
            className="fill-current stroke-current"
          />

          {/* Connected serif footer bar */}
          <path
            d="M42 88 L58 88"
            strokeWidth="5"
            strokeLinecap="round"
            className="stroke-current"
          />
        </svg>
      </div>

      {/* Styled text letters for modern agency name "llummedia" */}
      <span className="font-display font-medium tracking-tight text-white text-xl md:text-2xl flex items-baseline">
        <span className="inline-block relative">
          {/* We replace the text first character 'i' with our custom SVG above, and continue with "llummedia" */}
          <span className="sr-only">i</span>
        </span>
        <span className="font-sans font-extrabold tracking-tight bg-gradient-to-r from-neutral-50 to-neutral-300 bg-clip-text text-transparent group-hover:from-white group-hover:to-cyan-200 transition-colors duration-300">
          llummedia
        </span>

        {/* AI Node status badge */}
        <span className="ml-2 px-1.5 py-0.5 text-[9px] font-mono font-medium rounded-full bg-cyan-950/40 border border-cyan-800/20 text-cyan-400/90 whitespace-nowrap self-center hidden sm:inline-block">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-1"></span>
          AI NODE ACTIVE
        </span>
      </span>
    </a>
  );
}
