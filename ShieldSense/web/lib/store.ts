// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ShieldSense — Zustand Global State Store
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { create } from "zustand";
import { SMS_THREATS, CALL_THREATS, DASHBOARD_STATS, DEMO_SEGMENTS, type SMSThreat, type CallThreat, type DemoSegment } from "@/lib/mockData";

// ── TYPES ────────────────────────────────

interface DemoState {
  isRunning: boolean;
  currentSegmentIndex: number;
  currentSegment: DemoSegment | null;
  allSegments: DemoSegment[];
  transcriptHistory: DemoSegment[];
}

interface AppState {
  // Navigation
  activeTab: "dashboard" | "sms" | "calls" | "demo" | "coach";
  setActiveTab: (tab: AppState["activeTab"]) => void;

  // Threats
  smsThreats: SMSThreat[];
  callThreats: CallThreat[];

  // Dashboard stats (live-updating)
  stats: typeof DASHBOARD_STATS;
  threatsBlockedLive: number;
  incrementThreatsBlocked: () => void;

  // Demo scenario
  demo: DemoState;
  startDemo: () => void;
  stopDemo: () => void;
  advanceDemoSegment: () => void;

  // SMS analysis
  smsInput: string;
  setSmsInput: (val: string) => void;
  smsAnalysisResult: {
    threat_score: number;
    threat_type: string;
    manipulation_tactics: string[];
    ai_analysis: string;
    is_safe: boolean;
  } | null;
  isAnalyzingSms: boolean;
  analyzeSms: () => Promise<void>;

  // Shield orb state
  shieldPulseLevel: number; // 0-3: calm, alert, danger, critical
  setShieldPulse: (level: number) => void;
}

// ── STORE ────────────────────────────────

export const useShieldStore = create<AppState>((set, get) => ({
  activeTab: "dashboard",
  setActiveTab: (tab) => set({ activeTab: tab }),

  smsThreats: SMS_THREATS,
  callThreats: CALL_THREATS,

  stats: DASHBOARD_STATS,
  threatsBlockedLive: DASHBOARD_STATS.threats_blocked_today,
  incrementThreatsBlocked: () =>
    set((s) => ({ threatsBlockedLive: s.threatsBlockedLive + 1 })),

  demo: {
    isRunning: false,
    currentSegmentIndex: -1,
    currentSegment: null,
    allSegments: DEMO_SEGMENTS,
    transcriptHistory: [],
  },

  startDemo: () => {
    set({
      demo: {
        isRunning: true,
        currentSegmentIndex: 0,
        currentSegment: DEMO_SEGMENTS[0],
        allSegments: DEMO_SEGMENTS,
        transcriptHistory: [DEMO_SEGMENTS[0]],
      },
    });
  },

  stopDemo: () => {
    set({
      demo: {
        isRunning: false,
        currentSegmentIndex: -1,
        currentSegment: null,
        allSegments: DEMO_SEGMENTS,
        transcriptHistory: [],
      },
    });
  },

  advanceDemoSegment: () => {
    const { demo } = get();
    const nextIdx = demo.currentSegmentIndex + 1;
    if (nextIdx < DEMO_SEGMENTS.length) {
      const nextSeg = DEMO_SEGMENTS[nextIdx];
      set({
        demo: {
          ...demo,
          currentSegmentIndex: nextIdx,
          currentSegment: nextSeg,
          transcriptHistory: [...demo.transcriptHistory, nextSeg],
        },
      });
      // Auto-increment blocked counter on high threat
      if (nextSeg.threat_score > 80) {
        get().incrementThreatsBlocked();
      }
    } else {
      set((s) => ({
        demo: { ...s.demo, isRunning: false },
      }));
    }
  },

  smsInput: "",
  setSmsInput: (val) => set({ smsInput: val }),
  smsAnalysisResult: null,
  isAnalyzingSms: false,

  analyzeSms: async () => {
    const { smsInput } = get();
    if (!smsInput.trim()) return;
    set({ isAnalyzingSms: true, smsAnalysisResult: null });

    // Simulate AI processing delay
    await new Promise((r) => setTimeout(r, 1800));

    // Mock analysis based on keywords
    const lower = smsInput.toLowerCase();
    const keywords = ["click", "verify", "blocked", "suspended", "otp", "prize", "won", "urgent", "immediately", "arrest", "kyc", "challan", "refund"];
    const hits = keywords.filter((k) => lower.includes(k)).length;
    const score = Math.min(99, 25 + hits * 13);
    const tactics: string[] = [];
    if (lower.match(/urgent|immediately|now|today|expire/)) tactics.push("Urgency");
    if (lower.match(/bank|sbi|rbi|police|trai|government/)) tactics.push("Authority Impersonation");
    if (lower.match(/block|suspend|cancel|arrest/)) tactics.push("Fear of Loss");
    if (lower.match(/won|prize|cashback|reward|lucky/)) tactics.push("Greed Exploitation");
    if (lower.match(/otp|verify|confirm|share/)) tactics.push("Social Engineering");

    set({
      isAnalyzingSms: false,
      smsAnalysisResult: {
        threat_score: score,
        threat_type: score > 70 ? "phishing" : score > 40 ? "suspicious" : "safe",
        manipulation_tactics: tactics.length ? tactics : ["None Detected"],
        ai_analysis: score > 70
          ? `⚠️ HIGH THREAT: ShieldSense AI detected ${tactics.length} manipulation tactic(s) with ${score}% threat confidence. This message shows classic scam patterns.`
          : score > 40
          ? `🟡 SUSPICIOUS: ${tactics.length} potential manipulation signal(s) detected. Exercise caution before clicking any links.`
          : `✅ LIKELY SAFE: No significant manipulation tactics detected. Threat confidence is low at ${score}%.`,
        is_safe: score < 40,
      },
    });
  },

  shieldPulseLevel: 0,
  setShieldPulse: (level) => set({ shieldPulseLevel: level }),
}));
