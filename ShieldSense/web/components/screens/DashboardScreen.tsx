"use client";
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Home Dashboard Screen
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ShieldOrb from "@/components/ShieldOrb";
import ThreatCard from "@/components/ThreatCard";
import { useShieldStore } from "@/lib/store";
import { SHIELD_STATUSES } from "@/lib/mockData";

export default function DashboardScreen() {
  const { stats, threatsBlockedLive, smsThreats, callThreats } = useShieldStore();
  const [tick, setTick] = useState(0);
  const [liveThreatScore, setLiveThreatScore] = useState(18);

  // Simulate live fluctuating threat environment score
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
      setLiveThreatScore((prev) => {
        const delta = (Math.random() - 0.5) * 12;
        return Math.max(8, Math.min(45, prev + delta));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const recentThreats = [...smsThreats.slice(0, 2), ...callThreats.slice(0, 1)];

  const STAT_CARDS = [
    { label: "Blocked Today",  value: threatsBlockedLive, suffix: "",   color: "#ff1744", icon: "🛡️" },
    { label: "This Week",      value: stats.threats_blocked_week, suffix: "", color: "#ff6d00", icon: "📊" },
    { label: "Total Protected",value: stats.threats_blocked_total, suffix: "+", color: "#00f5ff", icon: "⚡" },
    { label: "AI Accuracy",    value: 98.1, suffix: "%", color: "#00e676", icon: "🎯" },
  ];

  return (
    <div className="flex flex-col gap-6 pb-4">
      {/* ── HERO ─────────────────────────────── */}
      <div className="glass-strong rounded-2xl p-6 flex flex-col items-center gap-4 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)" }} />
        </div>

        {/* Ambient threat meter label */}
        <div className="flex items-center gap-2 self-start">
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ background: "#00e676" }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="font-mono text-xs" style={{ color: "rgba(0,230,118,0.7)" }}>
            ALL SYSTEMS NOMINAL
          </span>
        </div>

        {/* Shield orb */}
        <ShieldOrb
          pulseLevel={0}
          protectionScore={stats.protection_score}
          size={200}
        />

        <div className="text-center">
          <p className="font-orbitron text-base font-bold gradient-text-cyan">
            You Are Protected
          </p>
          <p className="font-mono text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            AI cognitive defense active · 24/7 monitoring
          </p>
        </div>

        {/* Live threat environment bar */}
        <div className="w-full glass rounded-xl p-3">
          <div className="flex justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)" }}>
              Environment Threat Level
            </span>
            <span className="font-orbitron text-xs font-bold" style={{ color: "#00f5ff" }}>
              {Math.round(liveThreatScore)} / 100
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #00f5ff, #0066ff)" }}
              animate={{ width: `${liveThreatScore}%` }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>
          <p className="font-mono text-[9px] mt-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>
            Low risk environment · ShieldSense monitoring {5230 + tick * 3} signals
          </p>
        </div>
      </div>

      {/* ── STAT CARDS ───────────────────────── */}
      <div className="grid grid-cols-2 gap-3">
        {STAT_CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            className="glass hud-border p-4 flex flex-col gap-1"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-base">{card.icon}</span>
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: card.color }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
            </div>
            <p
              className="font-orbitron font-black"
              style={{ fontSize: 26, color: card.color, textShadow: `0 0 12px ${card.color}60` }}
            >
              {typeof card.value === "number" && card.value > 999
                ? card.value.toLocaleString("en-IN")
                : card.value}
              {card.suffix}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>
              {card.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── ACTIVE SHIELDS ───────────────────── */}
      <div className="glass rounded-2xl p-4">
        <h2 className="font-orbitron text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#00f5ff" }}>◈</span> Active Shields
        </h2>
        <div className="flex flex-col gap-2">
          {SHIELD_STATUSES.map((shield, i) => (
            <motion.div
              key={shield.name}
              className="flex items-center gap-3 py-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{ borderBottom: i < SHIELD_STATUSES.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}
            >
              <span className="text-base w-6 text-center">{shield.icon}</span>
              <span className="flex-1 font-mono text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
                {shield.name}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, #00f5ff60, #00f5ff)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${shield.accuracy}%` }}
                    transition={{ delay: i * 0.06 + 0.3, duration: 0.8 }}
                  />
                </div>
                <span className="font-mono text-[10px] font-bold w-10 text-right" style={{ color: "#00f5ff" }}>
                  {shield.accuracy}%
                </span>
              </div>
              <motion.div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: "#00e676" }}
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── RECENT THREAT FEED ───────────────── */}
      <div>
        <h2 className="font-orbitron text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#ff1744" }}>◈</span> Recent Threats
          <motion.span
            className="ml-auto font-mono text-[10px] px-2 py-0.5 rounded-full"
            style={{ background: "rgba(255,23,68,0.12)", color: "#ff1744", border: "1px solid rgba(255,23,68,0.25)" }}
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            LIVE
          </motion.span>
        </h2>
        <div className="flex flex-col gap-3">
          {recentThreats.map((threat, i) => {
            if ("message" in threat)
              return <ThreatCard key={threat.id} type="sms" threat={threat} index={i} />;
            return <ThreatCard key={threat.id} type="call" threat={threat} index={i} />;
          })}
        </div>
      </div>

      {/* ── WEEKLY CHART ─────────────────────── */}
      <div className="glass rounded-2xl p-4">
        <h2 className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#7c3aed" }}>◈</span> Weekly Defense Activity
        </h2>
        <div className="flex items-end gap-2 h-20">
          {stats.timeline.map((day, i) => {
            const pct = (day.blocked / 35) * 100;
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  className="w-full rounded-t-md"
                  style={{ background: i === stats.timeline.length - 1
                    ? "linear-gradient(to top, #00f5ff40, #00f5ff)"
                    : "linear-gradient(to top, rgba(0,245,255,0.12), rgba(0,245,255,0.3))",
                    boxShadow: i === stats.timeline.length - 1 ? "0 0 12px rgba(0,245,255,0.4)" : "none",
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${pct}%` }}
                  transition={{ delay: i * 0.07, duration: 0.6, ease: "easeOut" }}
                />
                <span className="font-mono text-[8px]" style={{ color: "rgba(255,255,255,0.25)" }}>
                  {day.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
