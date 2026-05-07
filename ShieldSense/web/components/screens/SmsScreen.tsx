"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ThreatCard from "@/components/ThreatCard";
import ThreatMeter from "@/components/ThreatMeter";
import { useShieldStore } from "@/lib/store";
import { getThreatColor } from "@/lib/utils";
import { TACTIC_INFO } from "@/lib/mockData";

const QUICK_PASTES = [
  { label: "E-Challan Scam", text: "ALERT: Your vehicle DL-3CAU-7821 has a pending e-challan of ₹2,500. Pay immediately: http://echallan-pay.xyz/verify" },
  { label: "Banking Phish",  text: "Dear Customer, your SBI account XXXX4521 will be blocked today! Update KYC: http://sbi-kyc-update.com/verify" },
  { label: "OTP Fraud",      text: "Your Paytm cashback of ₹5,000 is ready! Share OTP 847291 to claim. Expires in 10 minutes!" },
  { label: "Lottery Scam",   text: "Congratulations! You won ₹50,00,000 in Amazon Lucky Draw. Claim: http://amazon-prize.win/claim" },
];

export default function SmsScreen() {
  const { smsThreats, smsInput, setSmsInput, smsAnalysisResult, isAnalyzingSms, analyzeSms } = useShieldStore();
  const color = smsAnalysisResult ? getThreatColor(smsAnalysisResult.threat_score) : "#00f5ff";

  return (
    <div className="flex flex-col gap-6 pb-4">
      <div className="glass-strong rounded-2xl p-4 flex items-center gap-3">
        <span className="text-2xl">💬</span>
        <div>
          <h2 className="font-orbitron text-base font-bold gradient-text-cyan">SMS Guard</h2>
          <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>AI-powered message threat analysis</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-4 flex flex-col gap-3">
        <label className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "rgba(0,245,255,0.6)" }}>
          Paste Suspicious Message
        </label>
        <textarea
          id="sms-input"
          value={smsInput}
          onChange={(e) => setSmsInput(e.target.value)}
          placeholder="Paste the SMS you want to analyze..."
          rows={4}
          className="w-full resize-none rounded-xl p-3 font-mono text-sm outline-none"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,245,255,0.15)", color: "rgba(255,255,255,0.85)" }}
        />
        <div>
          <p className="font-mono text-[9px] uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.25)" }}>Try demo threat:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PASTES.map((q) => (
              <button key={q.label} onClick={() => setSmsInput(q.text)}
                className="px-2 py-1 rounded-lg font-mono text-[9px] uppercase tracking-wide"
                style={{ background: "rgba(0,245,255,0.06)", border: "1px solid rgba(0,245,255,0.15)", color: "rgba(0,245,255,0.7)" }}>
                {q.label}
              </button>
            ))}
          </div>
        </div>
        <motion.button id="analyze-sms-btn" onClick={analyzeSms} disabled={isAnalyzingSms || !smsInput.trim()}
          className="w-full py-3 rounded-xl font-orbitron font-bold text-sm uppercase tracking-widest relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,102,255,0.15))", border: "1px solid rgba(0,245,255,0.3)", color: "#00f5ff" }}
          whileTap={{ scale: 0.97 }}>
          {isAnalyzingSms && (
            <motion.div className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, transparent, rgba(0,245,255,0.1), transparent)" }}
              animate={{ x: ["-100%", "100%"] }} transition={{ duration: 1.2, repeat: Infinity }} />
          )}
          {isAnalyzingSms ? "⚡ Analyzing with AI..." : "🛡️ Analyze Threat"}
        </motion.button>
      </div>

      <AnimatePresence>
        {smsAnalysisResult && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="glass-strong rounded-2xl p-5 flex flex-col gap-4"
            style={{ border: `1px solid ${color}30`, boxShadow: `0 0 30px ${color}15` }}>
            <div className="flex items-center justify-between">
              <p className="font-orbitron font-black text-3xl" style={{ color, textShadow: `0 0 20px ${color}` }}>
                {smsAnalysisResult.threat_score}<span className="text-sm opacity-50 ml-1">/100</span>
              </p>
              <ThreatMeter score={smsAnalysisResult.threat_score} compact />
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
              <motion.div className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
                initial={{ width: 0 }} animate={{ width: `${smsAnalysisResult.threat_score}%` }}
                transition={{ duration: 1 }} />
            </div>
            <div className="rounded-xl p-3" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>AI Analysis</p>
              <p className="font-mono text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{smsAnalysisResult.ai_analysis}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {smsAnalysisResult.manipulation_tactics.map((tactic) => {
                const tc = TACTIC_INFO[tactic]?.color ?? "#64748b";
                return (
                  <div key={tactic} className="px-3 py-1.5 rounded-xl" style={{ background: `${tc}12`, border: `1px solid ${tc}30`, color: tc }}>
                    <p className="font-mono text-[10px] font-bold">{tactic}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: smsAnalysisResult.is_safe ? "rgba(0,230,118,0.08)" : "rgba(255,23,68,0.08)", border: `1px solid ${smsAnalysisResult.is_safe ? "rgba(0,230,118,0.25)" : "rgba(255,23,68,0.25)"}` }}>
              <span className="text-2xl">{smsAnalysisResult.is_safe ? "✅" : "🚨"}</span>
              <p className="font-orbitron font-bold text-sm" style={{ color: smsAnalysisResult.is_safe ? "#00e676" : "#ff1744" }}>
                {smsAnalysisResult.is_safe ? "Message Appears Safe" : "THREAT DETECTED — Do Not Click"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h2 className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#ff1744" }}>◈</span> Recent SMS Threats
        </h2>
        <div className="flex flex-col gap-3">
          {smsThreats.map((t, i) => <ThreatCard key={t.id} type="sms" threat={t} index={i} />)}
        </div>
      </div>
    </div>
  );
}
