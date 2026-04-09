import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadDMSerif } from "@remotion/google-fonts/DMSerifDisplay";

// Load fonts
const { fontFamily: SANS } = loadDMSans();
const { fontFamily: SERIF } = loadDMSerif();

// ── Brand tokens ──────────────────────────────────────────────────────────────
const GREEN  = "#00573F";
const GOLD   = "#DAC961";
const NAVY   = "#003E51";
const WHITE  = "#FFFFFF";

const BG             = "#F7F8F9";
const SURFACE        = "#FFFFFF";
const TEXT_PRIMARY   = "#003E51";
const TEXT_SECONDARY = "#003E5199";
const TEXT_MUTED     = "#003E5166";
const BORDER         = "#003E511A";

// ── helpers ───────────────────────────────────────────────────────────────────
function useFadeIn(startFrame: number, duration = 20) {
  const frame = useCurrentFrame();
  return interpolate(frame - startFrame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function useSlideUp(startFrame: number, duration = 20) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });
  return interpolate(progress, [0, 1], [40, 0]);
}

// ── StatusBar ─────────────────────────────────────────────────────────────────
function StatusBar() {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "8px 20px 4px", fontSize: 11, fontWeight: 600,
      color: TEXT_PRIMARY, fontFamily: SANS,
    }}>
      <span>12:45</span>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span>▲▲▲</span><span>79%</span>
      </div>
    </div>
  );
}

// ── BottomNav ─────────────────────────────────────────────────────────────────
function BottomNav({ active }: { active: "inbox" | "calendar" }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-around", alignItems: "center",
      padding: "10px 30px 16px",
      borderTop: `1px solid ${BORDER}`,
      background: SURFACE,
    }}>
      {(["inbox", "calendar"] as const).map((tab) => {
        const isActive = active === tab;
        return (
          <div key={tab} style={{
            background: isActive ? GOLD + "22" : "transparent",
            borderRadius: 12, padding: "8px 20px",
            color: isActive ? NAVY : TEXT_MUTED,
            fontSize: 11, fontWeight: isActive ? 700 : 500,
            fontFamily: SANS,
            display: "flex", alignItems: "center", gap: 5,
          }}>
            <span style={{ fontSize: 16 }}>{tab === "inbox" ? "✉" : "📅"}</span>
            {isActive && <span style={{ textTransform: "capitalize" }}>{tab}</span>}
          </div>
        );
      })}
    </div>
  );
}

// ── EmailCard ─────────────────────────────────────────────────────────────────
function EmailCard({
  sender, subject, body, time, important, highlighted, showAddToCalendar, delay,
}: {
  sender: string; subject: string; body: string; time: string;
  important?: boolean; highlighted?: boolean; showAddToCalendar?: boolean; delay: number;
}) {
  const opacity = useFadeIn(delay, 15);
  const translateY = useSlideUp(delay, 15);
  return (
    <div style={{
      opacity, transform: `translateY(${translateY}px)`,
      background: SURFACE, borderRadius: 16, padding: "12px 14px", marginBottom: 10,
      borderLeft: `4px solid ${highlighted ? GOLD : GREEN + "66"}`,
      boxShadow: highlighted ? `0 4px 20px ${GOLD}44` : `0 1px 6px ${BORDER}`,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 18,
          background: GREEN + "18",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: GREEN, fontWeight: 700, fontSize: 13, flexShrink: 0,
          fontFamily: SANS,
        }}>S2</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: TEXT_PRIMARY, fontFamily: SANS }}>{sender}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 10, color: TEXT_MUTED, fontFamily: SANS }}>{time}</span>
              {important && <span style={{ color: GOLD, fontSize: 12 }}>★</span>}
            </div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: TEXT_PRIMARY, marginTop: 2, fontFamily: SANS }}>{subject}</div>
          <div style={{ fontSize: 11, color: TEXT_SECONDARY, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: SANS }}>{body}</div>
          {showAddToCalendar && (
            <div style={{
              marginTop: 8, background: GREEN + "15", borderRadius: 8,
              padding: "5px 10px", display: "inline-flex", alignItems: "center",
              gap: 5, fontSize: 11, color: GREEN, fontWeight: 600, fontFamily: SANS,
            }}>
              📅 Add to calendar
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── InboxScreen ───────────────────────────────────────────────────────────────
function InboxScreen() {
  const frame = useCurrentFrame();
  const headerOpacity = useFadeIn(5, 15);
  const headerY = useSlideUp(5, 15);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: BG }}>
      <StatusBar />
      <div style={{ padding: "8px 20px 10px", opacity: headerOpacity, transform: `translateY(${headerY}px)` }}>
        <div style={{ fontSize: 11, color: TEXT_MUTED, fontFamily: SANS }}>Good morning,</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: NAVY, fontFamily: SANS, display: "flex", alignItems: "center", gap: 6 }}>
          Student 👋
          <div style={{ marginLeft: "auto", fontSize: 18 }}>🌙</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 0, margin: "0 16px 10px", background: "#E8E8E3", borderRadius: 12, padding: 3, opacity: useFadeIn(12, 12) }}>
        {["All", "Important", "Other"].map((t, i) => (
          <div key={t} style={{
            flex: 1, textAlign: "center", padding: "6px 0", borderRadius: 10,
            background: i === 1 ? SURFACE : "transparent",
            fontWeight: i === 1 ? 700 : 500, fontSize: 12,
            color: i === 1 ? NAVY : TEXT_MUTED, fontFamily: SANS,
            boxShadow: i === 1 ? `0 1px 4px ${BORDER}` : "none",
          }}>{t}</div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 6, padding: "0 16px 10px", opacity: useFadeIn(15, 12) }}>
        {["All", "Registrar", "Direct"].map((c, i) => (
          <div key={c} style={{
            padding: "4px 12px", borderRadius: 20,
            border: `1.5px solid ${i === 0 ? GOLD : BORDER}`,
            background: i === 0 ? GOLD + "18" : "transparent",
            fontSize: 11, fontWeight: i === 0 ? 700 : 500,
            color: i === 0 ? NAVY : TEXT_SECONDARY, fontFamily: SANS,
          }}>{c}</div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "hidden", padding: "0 16px" }}>
        <EmailCard sender="s202259040@kfup..." subject="New grade and feedba..." body="21705.202520.LEC · 252-ICS-353-01(Design/Analysis of Algorith..." time="4m ago" important highlighted={frame > 45} delay={20} />
        <EmailCard sender="s202251280@kfup..." subject="Fw: HW3 is due soon in..." body="From: do-not-reply@blackboard.com" time="13m ago" important showAddToCalendar delay={30} />
        <EmailCard sender="s202259040@kfupm..." subject="New grade and feedbac..." body="21705.202520.LEC · 252-ICS-353-01(Design/Analysis of Algorith..." time="8h ago" important delay={40} />
      </div>

      <BottomNav active="inbox" />
    </div>
  );
}

// ── CalendarScreen ────────────────────────────────────────────────────────────
function CalendarScreen() {
  const headerOpacity = useFadeIn(5, 15);
  const headerY = useSlideUp(5, 15);
  const calOpacity = useFadeIn(15, 20);
  const calY = useSlideUp(15, 20);
  const cardOpacity = useFadeIn(40, 20);
  const cardY = useSlideUp(40, 20);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dates = [
    [null, null, 1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24, 25, 26],
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: BG }}>
      <StatusBar />
      <div style={{ padding: "8px 20px 4px", opacity: headerOpacity, transform: `translateY(${headerY}px)`, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 800, color: NAVY, fontFamily: SANS }}>Schedule</div>
          <div style={{ fontSize: 11, color: TEXT_MUTED, fontFamily: SANS }}>2 upcoming events · April 2026</div>
        </div>
        <div style={{ fontSize: 18 }}>🌙</div>
      </div>

      <div style={{ margin: "8px 16px", background: SURFACE, borderRadius: 16, padding: "12px 12px", opacity: calOpacity, transform: `translateY(${calY}px)`, border: `1px solid ${BORDER}` }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20, marginBottom: 10 }}>
          <span style={{ color: TEXT_MUTED, fontSize: 14 }}>‹</span>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: NAVY, fontFamily: SANS }}>April</div>
            <div style={{ fontSize: 11, color: TEXT_MUTED, fontFamily: SANS }}>2026</div>
          </div>
          <span style={{ color: TEXT_MUTED, fontSize: 14 }}>›</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 6 }}>
          {days.map((d) => (
            <div key={d} style={{ textAlign: "center", fontSize: 10, color: d === "Sat" || d === "Sun" ? GOLD : TEXT_MUTED, fontWeight: 600, fontFamily: SANS }}>{d}</div>
          ))}
        </div>

        {dates.map((week, wi) => (
          <div key={wi} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 2 }}>
            {week.map((d, di) => (
              <div key={di} style={{
                textAlign: "center", fontSize: 13,
                fontWeight: d === 10 ? 800 : 400,
                color: d === 10 ? WHITE : d === 9 ? NAVY : TEXT_PRIMARY,
                background: d === 10 ? NAVY : d === 9 ? NAVY + "18" : "transparent",
                borderRadius: "50%", width: 28, height: 28,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto", position: "relative", fontFamily: SANS,
              }}>
                {d}
                {d === 13 && <div style={{ position: "absolute", bottom: 1, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: 2, background: GREEN }} />}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ margin: "0 16px", opacity: cardOpacity, transform: `translateY(${cardY}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 13, color: NAVY, fontFamily: SANS }}>Fri, Apr 10</span>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: GREEN + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: GREEN }}>+</div>
        </div>
        <div style={{ background: SURFACE, borderRadius: 14, padding: "12px 14px", display: "flex", gap: 10, boxShadow: `0 2px 12px ${BORDER}`, border: `1px solid ${BORDER}` }}>
          <div style={{ textAlign: "center", minWidth: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: NAVY, fontFamily: SANS }}>10:15</div>
            <div style={{ fontSize: 10, color: TEXT_MUTED, fontFamily: SANS }}>AM</div>
          </div>
          <div style={{ width: 2, background: GOLD, borderRadius: 2, alignSelf: "stretch" }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: NAVY, fontFamily: SANS }}>
              New grade and feedback for Quiz 3 in 252-ICS-353-01(Design/Analysis of Algorithms)
            </div>
            <div style={{ fontSize: 11, color: TEXT_MUTED, marginTop: 4, fontFamily: SANS }}>21705.202520.LEC</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <BottomNav active="calendar" />
    </div>
  );
}

// ── TitleCard ─────────────────────────────────────────────────────────────────
function TitleCard() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const textOpacity = useFadeIn(15, 20);
  const textY = useSlideUp(15, 20);
  const tagOpacity = useFadeIn(30, 20);

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(160deg, ${NAVY} 0%, ${GREEN} 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20,
    }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(${GOLD}18, transparent 70%)` }} />

      <div style={{ transform: `scale(${logoScale})`, width: 100, height: 100, borderRadius: 28, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, boxShadow: `0 16px 50px ${GOLD}55` }}>
        🚫
      </div>

      <div style={{ opacity: textOpacity, transform: `translateY(${textY}px)`, textAlign: "center" }}>
        {/* App name uses the serif display font for impact */}
        <div style={{ fontSize: 52, fontWeight: 400, color: WHITE, fontFamily: SERIF, letterSpacing: -0.5 }}>
          Unspammer
        </div>
        <div style={{ fontSize: 12, color: GOLD, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", fontFamily: SANS, marginTop: 4 }}>
          Smart Email · Smart Calendar
        </div>
      </div>

      <div style={{ opacity: tagOpacity, fontSize: 13, color: WHITE + "99", fontFamily: SANS, fontWeight: 400, textAlign: "center", maxWidth: 280, lineHeight: 1.6 }}>
        Filter spam. Surface what matters. Add deadlines to your calendar — automatically.
      </div>

      <div style={{ opacity: tagOpacity, width: 48, height: 3, borderRadius: 2, background: GREEN, marginTop: 4 }} />
    </AbsoluteFill>
  );
}

// ── Phone wrapper ─────────────────────────────────────────────────────────────
function Phone({ children, slideInFrom = "right" }: { children: React.ReactNode; slideInFrom?: "right" | "left" | "none" }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideProgress = spring({ frame, fps, config: { damping: 16, stiffness: 100, mass: 0.9 } });
  const translateX =
    slideInFrom === "none" ? 0
    : slideInFrom === "right" ? interpolate(slideProgress, [0, 1], [300, 0])
    : interpolate(slideProgress, [0, 1], [-300, 0]);

  return (
    <AbsoluteFill style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      background: `linear-gradient(160deg, ${NAVY} 0%, ${GREEN} 100%)`,
    }}>
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(${GOLD}22, transparent 70%)` }} />
      <div style={{ transform: `translateX(${translateX}px)`, width: 280, height: 560, borderRadius: 44, background: "#111", padding: 10, boxShadow: "0 40px 100px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.08)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", background: BG, position: "relative" }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export const UnspammerComposition: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={60}><TitleCard /></Sequence>
      <Sequence from={60} durationInFrames={90}><Phone slideInFrom="right"><InboxScreen /></Phone></Sequence>
      <Sequence from={150} durationInFrames={90}><Phone slideInFrom="left"><CalendarScreen /></Phone></Sequence>
      <Sequence from={240} durationInFrames={40}><TitleCard /></Sequence>
    </>
  );
};
