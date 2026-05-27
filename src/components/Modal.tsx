import React, { useState } from "react";
import { X, Mail, KeyRound, Sparkles, User, ShieldAlert, CheckCircle, BellRing } from "lucide-react";
import { motion } from "motion/react";

interface ModalProps {
  isOpen: boolean;
  type: "login" | "subscribe";
  onClose: () => void;
}

export default function Modal({ isOpen, type, onClose }: ModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate high-tech network handshaking
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        // Reset states
        setEmail("");
        setPassword("");
        setFullName("");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer" 
        onClick={onClose} 
      />

      {/* Box layout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#0f1422] p-6 text-left border border-slate-800 shadow-2xl z-10"
      >
        {/* Glow indicator */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white rounded-full p-1 bg-slate-900 border border-slate-800/80 transition-colors"
        >
          <X size={16} />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950/60 border border-emerald-500 text-emerald-400">
              <CheckCircle size={24} className="animate-bounce" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white">
              {type === "login" ? "Authentication Unified" : "Syndication Subscribed"}
            </h3>
            <p className="text-sm text-gray-450 px-4">
              {type === "login" 
                ? "Connecting core nodes... redirecting to your personalized GEO control panel."
                : "Thank you! You have successfully configured tracking updates. Watch for our monthly AI insight briefings."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase flex items-center gap-1.5">
                <Sparkles size={12} />
                Illummedia Ecosystem Node
              </span>
              <h3 className="text-2xl font-display font-medium text-white tracking-tight">
                {type === "login" ? "Welcome back" : "Establish your syndication"}
              </h3>
              <p className="text-xs text-gray-450 leading-relaxed">
                {type === "login" 
                  ? "Access your agency reports, search probability scores, and partner cluster maps."
                  : "Receive automated alerts whenever Conversational search engines index or cite your domains."}
              </p>
            </div>

            <div className="space-y-4">
              {type === "subscribe" && (
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-gray-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                      <User size={15} />
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2 pl-10 pr-4 text-xs font-medium text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono tracking-wider uppercase text-gray-400">
                  Work Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                    <Mail size={15} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2 pl-10 pr-4 text-xs font-medium text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono tracking-wider uppercase text-gray-400">
                  Password Key
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                    <KeyRound size={15} />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2 pl-10 pr-4 text-xs font-medium text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 py-2.5 text-xs font-semibold tracking-wider text-white shadow-xl hover:from-cyan-500 hover:to-blue-500 focus:outline-none disabled:opacity-55 transition-all text-center flex items-center justify-center"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <span>{type === "login" ? "Verify Identity" : "Launch Subscription"}</span>
              )}
            </button>

            {type === "login" ? (
              <div className="flex items-center justify-between text-[10px] text-gray-400 px-1 pt-1">
                <a href="#" className="hover:text-cyan-400 transition-colors">Forgot Credential?</a>
                <span>Strict API verification active</span>
              </div>
            ) : (
              <div className="text-[10px] text-gray-400 text-center flex items-center justify-center gap-1.5">
                <BellRing size={11} className="text-cyan-400" />
                <span>Zero spam, cancel tracking feeds with one click</span>
              </div>
            )}
          </form>
        )}
      </motion.div>
    </div>
  );
}
