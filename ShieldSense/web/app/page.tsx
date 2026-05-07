"use client";
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ShieldSense — Main App Page
// Splash → App shell with nav + screens
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavBar from "@/components/NavBar";
import DashboardScreen from "@/components/screens/DashboardScreen";
import SmsScreen       from "@/components/screens/SmsScreen";
import CallsScreen     from "@/components/screens/CallsScreen";
import DemoScreen      from "@/components/screens/DemoScreen";
import CoachScreen     from "@/components/screens/CoachScreen";
import { useShieldStore } from "@/lib/store";

// ── SPLASH SCREEN ──────────────────────────

function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center grid-bg"
      style={{ background: "radial-gradient(ellipse at center, #0a0f2e 0%, #030712 70%)", zIndex: 100 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Background particles */}
      {[...Array(16)].map((_, i) => (
        <motion.div key={i} className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Shield orb — simplified for splash */}
      <div className="relative flex items-center justify-center mb-8">
        {/* Outer rings */}
        {[160, 130, 100].map((size, i) => (
          <motion.div key={size}
            className="absolute rounded-full"
            style={{ width: size, height: size, border: `1px solid rgba(0,245,255,${0.08 + i * 0.06})` }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 8 + i * 3, repeat: Infinity, ease: "linear" }}
          />
        ))}
        {/* Pulse rings */}
        {[0, 1].map((i) => (
          <motion.div key={i}
            className="absolute rounded-full"
            style={{ width: 80, height: 80, border: "1px solid rgba(0,245,255,0.6)" }}
            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 1, ease: "easeOut" }}
          />
        ))}
        {/* Core */}
        <motion.div
          className="relative w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: "radial-gradient(circle, rgba(0,245,255,0.2), rgba(0,102,255,0.1))", border: "1.5px solid rgba(0,245,255,0.5)", boxShadow: "0 0 40px rgba(0,245,255,0.3)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}>
          <motion.svg width="40" height="40" viewBox="0 0 24 24" fill="none"
            animate={{ filter: ["drop-shadow(0 0 8px #00f5ff)", "drop-shadow(0 0 20px #00f5ff)", "drop-shadow(0 0 8px #00f5ff)"] }}
            transition={{ duration: 2, repeat: Infinity }}>
            <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"
              fill="rgba(0,245,255,0.15)" stroke="#00f5ff" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M9 12l2 2 4-4" stroke="#00f5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </div>

      {/* Text */}
      <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h1 className="font-orbitron font-black text-4xl gradient-text-cyan text-glow-cyan mb-2">
          ShieldSense
        </h1>
        <p className="font-mono text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          AI COGNITIVE DEFENSE SYSTEM
        </p>
      </motion.div>

      {/* Tagline */}
      <motion.p
        className="font-mono text-xs text-center mt-4 px-8"
        style={{ color: "rgba(255,255,255,0.25)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        Truecaller blocks numbers.{"\n"}ShieldSense blocks manipulation.
      </motion.p>

      {/* Loading bar */}
      <motion.div className="absolute bottom-16 w-48 h-0.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.06)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <motion.div className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #0066ff, #00f5ff)" }}
          initial={{ width: "0%" }} animate={{ width: "100%" }}
          transition={{ duration: 2.4, delay: 0.8, ease: "easeInOut" }} />
      </motion.div>
      <motion.p className="absolute bottom-10 font-mono text-[10px] tracking-widest"
        style={{ color: "rgba(0,245,255,0.35)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        INITIALIZING AI DEFENSE ENGINE...
      </motion.p>
    </motion.div>
  );
}

// ── SCREEN ROUTER ───────────────────────────

function ScreenContent({ tab }: { tab: string }) {
  switch (tab) {
    case "dashboard": return <DashboardScreen />;
    case "sms":       return <SmsScreen />;
    case "calls":     return <CallsScreen />;
    case "demo":      return <DemoScreen />;
    case "coach":     return <CoachScreen />;
    default:          return <DashboardScreen />;
  }
}

// ── MAIN APP ────────────────────────────────

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const { activeTab } = useShieldStore();

  return (
    <main className="min-h-screen grid-bg" style={{ background: "var(--bg-primary)" }}>
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" onDone={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <NavBar />
          {/* Scanline overlay */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
            <div className="scanline" />
          </div>
          {/* Main content */}
          <div className="max-w-2xl mx-auto px-4 pt-24 pb-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <ScreenContent tab={activeTab} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </main>
  );
}
