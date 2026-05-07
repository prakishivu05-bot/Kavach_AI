"use client";
import { motion } from "framer-motion";
import { TACTIC_INFO } from "@/lib/mockData";

const COACH_TIPS = [
  { icon: "🚫", title: "Never Transfer Money on a Call", body: "No government agency, bank, or RBI will ever ask you to transfer money to a 'safe account' over a phone call. This is ALWAYS a scam.", level: "critical" },
  { icon: "🔐", title: "Never Share OTP With Anyone", body: "Your OTP is your password. Paytm, UPI, and banks NEVER ask for OTP over calls. Sharing it gives instant account access.", level: "critical" },
  { icon: "🧠", title: "Urgency = Red Flag", body: "Scammers create artificial time pressure to prevent you from thinking clearly. A '30 minute' deadline is always fake. Real legal matters take days.", level: "high" },
  { icon: "🛑", title: "Don't Stay Isolated", body: "If someone says 'don't tell your family', that's the biggest scam signal. Always consult someone you trust before any decision.", level: "high" },
  { icon: "✅", title: "Verify Independently", body: "Got a call from 'police'? Hang up and call the official number yourself. Real authorities welcome independent verification.", level: "medium" },
  { icon: "🔍", title: "Check Government Domains", body: "Real e-challans: parivahan.gov.in. Real SBI: onlinesbi.sbi. Always verify domains before clicking any payment links.", level: "medium" },
];

const LEVEL_COLORS: Record<string, string> = { critical: "#ff1744", high: "#ff6d00", medium: "#ffd600" };

export default function CoachScreen() {
  return (
    <div className="flex flex-col gap-5 pb-4">
      {/* Header */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <motion.span className="text-3xl"
            animate={{ filter: ["drop-shadow(0 0 6px #00f5ff)", "drop-shadow(0 0 16px #00f5ff)", "drop-shadow(0 0 6px #00f5ff)"] }}
            transition={{ duration: 2, repeat: Infinity }}>🤖</motion.span>
          <div>
            <h2 className="font-orbitron text-base font-bold gradient-text-cyan">AI Coach</h2>
            <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              Your cognitive defense training module
            </p>
          </div>
        </div>
        <div className="rounded-xl p-3" style={{ background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.12)" }}>
          <p className="font-mono text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
            Scammers exploit psychological vulnerabilities — fear, greed, urgency, and trust. ShieldSense AI Coach trains you to recognize and resist these attacks in real time.
          </p>
        </div>
      </div>

      {/* Manipulation tactics overview */}
      <div className="glass rounded-2xl p-4">
        <p className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#7c3aed" }}>◈</span> Common Attack Tactics
        </p>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(TACTIC_INFO).slice(0, 6).map(([name, info]) => (
            <motion.div key={name} className="rounded-xl p-2.5 cursor-pointer"
              style={{ background: `${info.color}0d`, border: `1px solid ${info.color}25` }}
              whileHover={{ scale: 1.03, borderColor: `${info.color}50` }}>
              <p className="font-mono text-[10px] font-bold leading-tight" style={{ color: info.color }}>{name}</p>
              <p className="font-mono text-[9px] mt-1 leading-tight" style={{ color: "rgba(255,255,255,0.4)" }}>{info.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Defense tips */}
      <div>
        <p className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#00e676" }}>◈</span> Defense Playbook
        </p>
        <div className="flex flex-col gap-3">
          {COACH_TIPS.map((tip, i) => {
            const color = LEVEL_COLORS[tip.level];
            return (
              <motion.div key={tip.title}
                className="glass hud-border p-4 flex gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.01 }}>
                <span className="text-xl flex-shrink-0">{tip.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-orbitron font-bold text-xs" style={{ color: "rgba(255,255,255,0.9)" }}>{tip.title}</p>
                    <span className="px-1.5 py-0.5 rounded-full font-mono text-[8px] uppercase"
                      style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}>
                      {tip.level}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{tip.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick quiz teaser */}
      <motion.div className="glass-strong rounded-2xl p-5 text-center"
        style={{ border: "1px solid rgba(0,245,255,0.2)" }}>
        <span className="text-3xl">🎯</span>
        <p className="font-orbitron font-bold text-sm mt-2 gradient-text-cyan">Threat IQ Quiz</p>
        <p className="font-mono text-xs mt-1 mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>
          Test your scam detection skills — coming in Phase 2
        </p>
        <div className="inline-block px-4 py-2 rounded-xl font-mono text-xs"
          style={{ background: "rgba(0,245,255,0.06)", border: "1px solid rgba(0,245,255,0.2)", color: "rgba(0,245,255,0.5)" }}>
          🔒 Unlocks with AI Integration
        </div>
      </motion.div>
    </div>
  );
}
