import React, { useState } from "react";
import { ActiveSection } from "../types";
import LogoWithLightbulb from "./LogoWithLightbulb";
import { Menu, X, Landmark, ArrowRight, ShieldCheck, Mail, KeyRound, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: ActiveSection;
  onOpenModal: (type: "login" | "subscribe") => void;
}

export default function Header({ activeSection, onOpenModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [switchPosition, setSwitchPosition] = useState<"login" | "subscribe">("login");

  const navLinks = [
    { name: "Understand (Ai)", href: "#understand" },
    { name: "Collaborate", href: "#collaborate" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const handleSwitchToggle = (target: "login" | "subscribe") => {
    setSwitchPosition(target);
    onOpenModal(target);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800/60 bg-[#0b0f19]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Dynamic Logo */}
        <LogoWithLightbulb activeSection={activeSection} />

        {/* Center: Desktop Nav Navigation menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-white ${
                (link.href === "#understand" && activeSection === "understand") ||
                (link.href === "#collaborate" && activeSection === "collaborate") ||
                (link.href === "#about" && activeSection === "about") ||
                (link.href === "#contact" && activeSection === "contact")
                  ? "text-cyan-400 font-semibold"
                  : "text-gray-400"
              }`}
            >
              {link.name}
            </a>
          ))}

          {/* Anchor link 5: GEO scan. A CTA button linking directly to contact scan */}
          <a
            href="#contact"
            className="rounded-md bg-slate-900 border border-slate-700/80 px-4 py-2 text-xs font-mono font-bold tracking-wider text-white shadow-xl hover:bg-slate-800 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            GEO SCAN
          </a>
        </nav>

        {/* Right Side: Log In and Subscribe Dynamic Light Switch */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative flex items-center p-1 rounded-full bg-slate-950/80 border border-slate-800/80 h-9 w-[180px]">
            {/* Animated Slider Capsule Backing */}
            <motion.div
              className="absolute top-1 bottom-1 rounded-full bg-slate-800/80 border border-slate-700/50 shadow-inner"
              initial={false}
              animate={{
                left: switchPosition === "login" ? "4px" : "90px",
                right: switchPosition === "login" ? "90px" : "4px",
              }}
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
            />

            {/* Log In Selection Panel */}
            <button
              onClick={() => handleSwitchToggle("login")}
              className={`relative z-10 w-1/2 text-center text-xs font-semibold tracking-wider transition-colors duration-300 ${
                switchPosition === "login" ? "text-cyan-400 font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              Log In
            </button>

            {/* Subscribe Selection Panel */}
            <button
              onClick={() => handleSwitchToggle("subscribe")}
              className={`relative z-10 w-1/2 text-center text-xs font-semibold tracking-wider transition-colors duration-300 ${
                switchPosition === "subscribe" ? "text-cyan-400 font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#contact"
            className="rounded-md bg-slate-900 px-3 py-1.5 text-[10px] font-mono font-bold tracking-wide text-white border border-gray-800"
          >
            GEO SCAN
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-400 hover:text-white p-1"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation with animations */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-gray-800/80 bg-[#0c101d] overflow-hidden"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-350 hover:bg-slate-900 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="border-t border-gray-800 py-3 mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">Account Access</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal("login");
                    }}
                    className="rounded-full px-3 py-1 text-xs bg-slate-900 text-gray-300 border border-gray-800"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal("subscribe");
                    }}
                    className="rounded-full px-3 py-1 text-xs bg-cyan-900/60 text-cyan-400 border border-cyan-800/40"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
