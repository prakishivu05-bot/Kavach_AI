"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Waveform from "@/components/Waveform";
import ThreatMeter from "@/components/ThreatMeter";
import { useShieldStore } from "@/lib/store";
import { getThreatColor } from "@/lib/utils";
import { TACTIC_INFO } from "@/lib/mockData";

export default function DemoScreen() {
  const { demo, startDemo, stopDemo, advanceDemoSegment } = useShieldStore();
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const segTimerRef = useRef<NodeJS.Timeout | null>(null);

  const seg = demo.currentSegment;
  const score = seg?.threat_score ?? 0;
  const color = getThreatColor(score);
  const waveColor = score > 70 ? "#ff1744" : score > 40 ? "#ffd600" : "#00f5ff";

  function handleStart() {
    setElapsed(0);
    startDemo();
    // Advance through segments at timed intervals
    let idx = 0;
    const schedule = () => {
      const segments = demo.allSegments;
      if (idx < segments.length - 1) {
        idx++;
        const delay = segments[idx].time_offset ?? 4000;
        segTimerRef.current = setTimeout(() => {
          advanceDemoSegment();
          schedule();
        }, delay);
      }
    };
    setTimeout(() => { advanceDemoSegment(); schedule(); }, 100);
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
  }

  function handleStop() {
    if (timerRef.current) clearInterval(timerRef.current);
    if (segTimerRef.current) clearTimeout(segTimerRef.current);
    stopDemo();
    setElapsed(0);
  }

  useEffect(() => {
    if (!demo.isRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [demo.isRunning]);

  return (
    <div className="flex flex-col gap-5 pb-4">
      {/* Header */}
      <div className="glass-strong rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <motion.span className="text-2xl"
            animate={{ filter: demo.isRunning ? ["drop-shadow(0 0 6px #ff1744)", "drop-shadow(0 0 14px #ff1744)", "drop-shadow(0 0 6px #ff1744)"] : "none" }}
            transition={{ duration: 1, repeat: Infinity }}>
            {demo.isRunning ? "📡" : "▶️"}
          </motion.span>
          <div>
            <h2 className="font-orbitron text-base font-bold gradient-text-cyan">Live Call Defense</h2>
            <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              Real-time manipulation detection simulation
            </p>
          </div>
        </div>
      </div>

      {/* Waveform + score display */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden">
        {demo.isRunning && (
          <motion.div className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% 50%, ${waveColor}08, transparent 70%)` }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }} />
        )}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>
              {demo.isRunning ? "CALL IN PROGRESS" : "STANDBY"}
            </p>
            <p className="font-mono text-xs font-bold" style={{ color: waveColor }}>
              {demo.isRunning ? `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}` : "00:00"}
            </p>
          </div>
          <ThreatMeter score={score} compact />
        </div>

        {/* Waveform */}
        <Waveform
          intensity={seg?.waveform_intensity ?? 0.15}
          isActive={demo.isRunning}
          color={waveColor}
          barCount={36}
          height={72}
        />

        {/* Caller info */}
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: `${waveColor}18`, border: `1px solid ${waveColor}30` }}>
            <span className="text-lg">📞</span>
          </div>
          <div>
            <p className="font-mono text-sm font-bold" style={{ color: "rgba(255,255,255,0.9)" }}>
              {demo.isRunning ? "Mumbai Cyber Crime Cell" : "No Active Call"}
            </p>
            <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              {demo.isRunning ? "+91-11-2345-6789 · CALLER ID SPOOFED" : "Start demo to simulate a scam call"}
            </p>
          </div>
          {demo.isRunning && (
            <motion.div className="ml-auto w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#ff1744" }}
              animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
          )}
        </div>

        {/* Start / Stop */}
        <motion.button
          id={demo.isRunning ? "stop-demo-btn" : "start-demo-btn"}
          onClick={demo.isRunning ? handleStop : handleStart}
          className="w-full py-3 rounded-xl font-orbitron font-bold text-sm uppercase tracking-widest relative overflow-hidden"
          style={{
            background: demo.isRunning
              ? "linear-gradient(135deg, rgba(255,23,68,0.15), rgba(124,58,237,0.15))"
              : "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,102,255,0.15))",
            border: `1px solid ${demo.isRunning ? "rgba(255,23,68,0.4)" : "rgba(0,245,255,0.3)"}`,
            color: demo.isRunning ? "#ff1744" : "#00f5ff",
          }}
          whileTap={{ scale: 0.97 }}>
          {demo.isRunning ? "⬛ Stop Demo" : "▶ Play Demo Scam"}
        </motion.button>
      </div>

      {/* Active alert */}
      <AnimatePresence>
        {seg?.alert && demo.isRunning && (
          <motion.div
            key={seg.alert}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="rounded-2xl p-4 flex items-start gap-3"
            style={{ background: `${color}12`, border: `1px solid ${color}35`, boxShadow: `0 0 20px ${color}20` }}>
            <motion.span className="text-xl flex-shrink-0"
              animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.5 }}>
              ⚠️
            </motion.span>
            <div>
              <p className="font-orbitron font-bold text-sm" style={{ color }}>{seg.alert}</p>
              {seg.tactic && (
                <div className="mt-1 inline-block px-2 py-0.5 rounded-full font-mono text-[9px] uppercase"
                  style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}>
                  {seg.tactic}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Coaching */}
      <AnimatePresence>
        {seg?.coaching && demo.isRunning && (
          <motion.div
            key={seg.coaching}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass rounded-2xl p-4 flex items-start gap-3">
            <span className="text-xl flex-shrink-0">🤖</span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(0,245,255,0.6)" }}>ShieldSense AI Coach</p>
              <p className="font-mono text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>{seg.coaching}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live transcript */}
      {demo.transcriptHistory.length > 0 && (
        <div className="glass rounded-2xl p-4 flex flex-col gap-2">
          <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Live Transcript</p>
          <div className="flex flex-col gap-2 max-h-56 overflow-y-auto">
            {demo.transcriptHistory.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                className="flex gap-2 items-start">
                <span className="font-mono text-[9px] mt-0.5 flex-shrink-0" style={{ color: getThreatColor(s.threat_score) }}>
                  [{String(Math.floor((i * 4) / 60)).padStart(2,"0")}:{String((i * 4) % 60).padStart(2,"0")}]
                </span>
                <p className="font-mono text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{s.transcript}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
