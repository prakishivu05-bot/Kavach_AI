"use client";
import { motion } from "framer-motion";
import ThreatCard from "@/components/ThreatCard";
import { useShieldStore } from "@/lib/store";

export default function CallsScreen() {
  const { callThreats } = useShieldStore();
  return (
    <div className="flex flex-col gap-6 pb-4">
      <div className="glass-strong rounded-2xl p-4 flex items-center gap-3">
        <span className="text-2xl">📞</span>
        <div>
          <h2 className="font-orbitron text-base font-bold gradient-text-cyan">Call Shield</h2>
          <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
            Vishing & deepfake voice detection
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Blocked",   value: "3",    color: "#ff1744" },
          { label: "Deepfake",  value: "1",    color: "#7c3aed" },
          { label: "Accuracy",  value: "96%",  color: "#00e676" },
        ].map((s) => (
          <div key={s.label} className="glass rounded-xl p-3 text-center">
            <p className="font-orbitron font-black text-xl" style={{ color: s.color }}>{s.value}</p>
            <p className="font-mono text-[9px] uppercase tracking-wide mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Deepfake alert banner */}
      <motion.div className="glass rounded-2xl p-4 flex items-start gap-3"
        style={{ border: "1px solid rgba(124,58,237,0.3)", background: "rgba(124,58,237,0.06)" }}
        animate={{ boxShadow: ["0 0 0px rgba(124,58,237,0.2)", "0 0 20px rgba(124,58,237,0.3)", "0 0 0px rgba(124,58,237,0.2)"] }}
        transition={{ duration: 3, repeat: Infinity }}>
        <span className="text-xl flex-shrink-0">🤖</span>
        <div>
          <p className="font-orbitron font-bold text-sm" style={{ color: "#a78bfa" }}>Deepfake Voice Detection Active</p>
          <p className="font-mono text-[10px] leading-relaxed mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            ShieldSense uses RawNet2 + Resemblyzer AI to detect AI-cloned voices in real-time. A 87% deepfake call was blocked today.
          </p>
        </div>
      </motion.div>

      <div>
        <h2 className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#ff1744" }}>◈</span> Recent Call Threats
        </h2>
        <div className="flex flex-col gap-3">
          {callThreats.map((t, i) => <ThreatCard key={t.id} type="call" threat={t} index={i} />)}
        </div>
      </div>

      {/* How it works */}
      <div className="glass rounded-2xl p-4">
        <p className="font-orbitron text-sm font-bold mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
          <span style={{ color: "#00f5ff" }}>◈</span> How Call Shield Works
        </p>
        <div className="flex flex-col gap-3">
          {[
            { step: "01", title: "Real-Time Audio Analysis", desc: "Whisper + Wav2Vec2 transcribes and analyzes speech patterns live" },
            { step: "02", title: "Deepfake Voice Detection", desc: "RawNet2 & Resemblyzer compare voice embeddings to detect AI clones" },
            { step: "03", title: "Manipulation Pattern AI", desc: "DistilBERT scans transcript for psychological manipulation tactics" },
            { step: "04", title: "AI Coach Response", desc: "Real-time coaching alerts protect you from social engineering attacks" },
          ].map((item, i) => (
            <motion.div key={item.step} className="flex gap-3"
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
              <span className="font-orbitron font-black text-xs flex-shrink-0 mt-0.5" style={{ color: "rgba(0,245,255,0.4)" }}>
                {item.step}
              </span>
              <div>
                <p className="font-mono text-xs font-bold" style={{ color: "rgba(255,255,255,0.8)" }}>{item.title}</p>
                <p className="font-mono text-[10px] leading-relaxed mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
