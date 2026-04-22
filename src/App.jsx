import { useState, useEffect, useRef, useCallback } from "react";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#E8D5A3";
const GOLD_DIM = "#7A6330";
const BG = "#080810";
const SURFACE = "#0F0F1A";
const SURFACE2 = "#141420";
const SURFACE3 = "#1A1A28";
const BORDER = "#1E1C30";
const TEXT = "#F0EBE0";
const TEXT_MUTED = "#8A8070";
const TEXT_DIM = "#4A4535";
const EMBER = "#E8824A";
const CELESTIAL = "#5A8AE8";

const injectFonts = () => {
  const link = document.createElement("link");
  link.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;900&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap";
  link.rel = "stylesheet";
  document.head.appendChild(link);
};

function useStars(count = 180) {
  return useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.8 + 0.3,
      opacity: Math.random() * 0.6 + 0.1,
      twinkleDuration: Math.random() * 4 + 3,
      twinkleDelay: Math.random() * 5,
    }))
  ).current;
}

const NAV_LINKS = ["Features", "Magic System", "Pricing", "Community"];
const FEATURES = [
  {
    id: "studio",
    icon: "✍",
    label: "Writing Studio",
    color: GOLD,
    headline: "Write like the stories inside you are infinite.",
    sub: "Chapter editor with split-screen notes, full manuscript mode, sprint timer, focus mode, and 30-day version history. Every session captured. Every draft preserved.",
    tags: ["Chapter Editor", "Focus Mode", "Sprint Timer", "Version History", "Auto-Save", "Offline Mode"],
    preview: "studio",
  },
  {
    id: "characters",
    icon: "⚔",
    label: "Character Hub",
    color: CELESTIAL,
    headline: "Every character alive in one place.",
    sub: "Rich character sheets with voice profiles, arc timelines, and a living relationship web showing every alliance, rivalry, and secret bond across your entire cast.",
    tags: ["Character Sheets", "Relationship Web", "Voice Profiles", "POV Tracker", "Arc Timeline", "Appearance Tracker"],
    preview: "characters",
  },
  {
    id: "world",
    icon: "🌍",
    label: "World Atlas",
    color: "#5AE8A4",
    headline: "Your world deserves to be mapped.",
    sub: "Kingdoms, religions, noble houses, creatures, artifacts, ancient wars — all organized in a living lore atlas that cross-links automatically as you write.",
    tags: ["Kingdoms & Nations", "Noble Houses", "Religions", "Creatures", "Artifacts", "History Timeline"],
    preview: "world",
  },
  {
    id: "magic",
    icon: "✦",
    label: "Magic System Builder",
    color: "#C07AE8",
    headline: "Build rules. Break them intentionally.",
    sub: "Define sources, costs, limits, schools, and forbidden abilities — then let the contradiction checker catch the moments your magic breaks its own rules.",
    tags: ["Source & Cost", "Schools & Types", "Forbidden Powers", "Logic Checker", "Contradiction Alerts", "Power Registry"],
    preview: "magic",
  },
  {
    id: "plot",
    icon: "📜",
    label: "Plot Architect",
    color: EMBER,
    headline: "See your whole story at once.",
    sub: "Scene cards, act structures, subplot trackers, foreshadowing linkers, and a pacing heatmap that shows you where your tension lives — and where it disappears.",
    tags: ["Story Beats", "Act Structure", "Subplot Threads", "Foreshadowing", "Pacing Heatmap", "Tension Curve"],
    preview: "plot",
  },
];

const PLANS = [
  {
    name: "Wanderer",
    price: "Free",
    sub: "Forever",
    color: TEXT_MUTED,
    border: BORDER,
    features: ["1 project", "3 characters", "5 locations", "Basic writing studio", "10,000-word export", "5 snapshots"],
    cta: "Begin Your Journey",
    ctaBg: SURFACE3,
    ctaColor: TEXT,
  },
  {
    name: "Scribe",
    price: "$9",
    sub: "/ month",
    badge: "Most Popular",
    color: GOLD,
    border: GOLD_DIM,
    features: ["Unlimited projects", "Unlimited characters & lore", "Full Writing Studio", "Character Hub + Relationship Web", "World Atlas + Magic Builder", "Timeline Engine", "Plot Architect", "Export PDF & DOCX", "1-year version history"],
    cta: "Start Writing",
    ctaBg: GOLD,
    ctaColor: "#0A0808",
  },
  {
    name: "Archmage",
    price: "$19",
    sub: "/ month",
    color: "#C07AE8",
    border: "#6A3A8A",
    features: ["Everything in Scribe", "AI Intelligence Layer", "Co-author collaboration", "Lore consistency scanner", "EPUB export", "World Bible sharing", "Custom themes", "Advanced analytics", "Unlimited devices"],
    cta: "Unlock Full Power",
    ctaBg: "#C07AE8",
    ctaColor: "#0A0808",
  },
];

const STATS = [
  { value: "12", label: "Core Modules" },
  { value: "50+", label: "Worldbuilding Fields" },
  { value: "∞", label: "Lore Entries" },
  { value: "1", label: "Tool to Rule Them All" },
];

function StarField({ stars }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: var(--base-op); }
          50% { opacity: calc(var(--base-op) * 0.2); }
        }
        @keyframes float-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px 0px rgba(201,168,76,0.15); }
          50% { box-shadow: 0 0 40px 8px rgba(201,168,76,0.35); }
        }
        @keyframes draw-line {
          from { stroke-dashoffset: 200; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes subtle-drift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes rune-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .lw-tab:hover { background: rgba(201,168,76,0.08) !important; }
        .lw-tab.active { background: rgba(201,168,76,0.12) !important; border-color: rgba(201,168,76,0.4) !important; }
        .lw-plan-card:hover { transform: translateY(-4px); transition: transform 0.3s ease; }
        .lw-cta:hover { filter: brightness(1.15); transform: translateY(-2px); }
        .lw-cta { transition: all 0.2s ease; }
        .lw-nav-link:hover { color: #E8D5A3 !important; }
        .lw-nav-link { transition: color 0.2s; }
        .lw-tag { transition: all 0.2s; }
        .lw-tag:hover { background: rgba(201,168,76,0.15) !important; color: #E8D5A3 !important; }
        .lw-feature-icon { animation: subtle-drift 4s ease-in-out infinite; }
      `}</style>
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: s.size > 1.4 ? `radial-gradient(circle, ${GOLD_LIGHT}, rgba(255,255,255,0.3))` : "rgba(255,255,255,0.7)",
            "--base-op": s.opacity,
            animation: `twinkle ${s.twinkleDuration}s ${s.twinkleDelay}s ease-in-out infinite`,
            opacity: s.opacity,
          }}
        />
      ))}
      {/* Subtle radial nebula */}
      <div style={{
        position: "absolute", top: "20%", left: "60%",
        width: 600, height: 600,
        background: "radial-gradient(circle, rgba(90,138,232,0.04) 0%, transparent 70%)",
        transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "70%", left: "20%",
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(192,122,232,0.04) 0%, transparent 70%)",
        transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }} />
    </div>
  );
}

function Navbar({ scrolled }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 40px",
      height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${BORDER}` : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 2L16.5 9H24L18 13.5L20.5 20.5L14 16L7.5 20.5L10 13.5L4 9H11.5L14 2Z" fill={GOLD} opacity="0.9"/>
          <circle cx="14" cy="14" r="4" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.4"/>
        </svg>
        <span style={{
          fontFamily: "Cinzel, serif",
          fontSize: 18,
          fontWeight: 700,
          color: TEXT,
          letterSpacing: "0.08em",
        }}>LOREWRIGHT</span>
      </div>
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {NAV_LINKS.map(l => (
          <span key={l} className="lw-nav-link" style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 14, fontWeight: 400,
            color: TEXT_MUTED, cursor: "pointer",
            letterSpacing: "0.03em",
          }}>{l}</span>
        ))}
        <button className="lw-cta" style={{
          fontFamily: "DM Sans, sans-serif", fontSize: 13, fontWeight: 600,
          color: "#0A0808", background: GOLD,
          border: "none", borderRadius: 6, padding: "8px 20px",
          cursor: "pointer", letterSpacing: "0.04em",
        }}>Begin Your World</button>
      </div>
    </nav>
  );
}

function Hero() {
  const [entered, setEntered] = useState(false);
  useEffect(() => { setTimeout(() => setEntered(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "120px 40px 80px", textAlign: "center", position: "relative",
    }}>
      {/* Top ornament */}
      <div style={{
        opacity: entered ? 1 : 0, transition: "opacity 0.8s ease 0.2s",
        marginBottom: 32,
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <div style={{ height: 1, width: 80, background: `linear-gradient(to right, transparent, ${GOLD_DIM})` }} />
        <span style={{ fontFamily: "Cinzel, serif", fontSize: 10, color: GOLD_DIM, letterSpacing: "0.3em", textTransform: "uppercase" }}>
          The Writer's Universe
        </span>
        <div style={{ height: 1, width: 80, background: `linear-gradient(to left, transparent, ${GOLD_DIM})` }} />
      </div>

      <h1 style={{
        fontFamily: "Cinzel, serif",
        fontSize: "clamp(42px, 6.5vw, 88px)",
        fontWeight: 700,
        lineHeight: 1.05,
        color: TEXT,
        maxWidth: 900,
        letterSpacing: "0.02em",
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(24px)",
        transition: "all 0.9s ease 0.3s",
        marginBottom: 8,
      }}>
        Build the World.<br />
        <span style={{
          background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 40%, ${GOLD} 70%, #F5D78E 100%)`,
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: "shimmer 4s linear infinite",
        }}>Write the Legend.</span>
      </h1>

      <p style={{
        fontFamily: "EB Garamond, serif",
        fontSize: "clamp(17px, 2vw, 22px)",
        color: TEXT_MUTED,
        maxWidth: 620,
        lineHeight: 1.7,
        marginTop: 24,
        marginBottom: 48,
        fontStyle: "italic",
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.9s ease 0.5s",
      }}>
        The premium writing platform for fantasy authors — where your characters, 
        worlds, magic systems, and stories all live in one beautiful, intelligent space.
      </p>

      <div style={{
        display: "flex", gap: 16, alignItems: "center",
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.9s ease 0.7s",
        flexWrap: "wrap", justifyContent: "center",
      }}>
        <button className="lw-cta" style={{
          fontFamily: "Cinzel, serif", fontSize: 14, fontWeight: 600,
          color: "#0A0808", background: GOLD,
          border: "none", borderRadius: 8,
          padding: "15px 36px", cursor: "pointer",
          letterSpacing: "0.08em", textTransform: "uppercase",
          boxShadow: `0 0 40px rgba(201,168,76,0.3), 0 4px 20px rgba(0,0,0,0.5)`,
        }}>Begin Your World — Free</button>
        <button className="lw-cta" style={{
          fontFamily: "DM Sans, sans-serif", fontSize: 14, fontWeight: 500,
          color: TEXT_MUTED, background: "transparent",
          border: `1px solid ${BORDER}`, borderRadius: 8,
          padding: "14px 28px", cursor: "pointer",
        }}>Watch the Tour ▷</button>
      </div>

      <p style={{
        fontFamily: "DM Sans, sans-serif", fontSize: 12,
        color: TEXT_DIM, marginTop: 20,
        opacity: entered ? 1 : 0, transition: "opacity 0.9s ease 0.9s",
      }}>
        No credit card required · Free forever plan · 14-day Archmage trial
      </p>

      {/* Decorative rune ring */}
      <div style={{
        position: "absolute", bottom: 40, left: "50%",
        transform: "translateX(-50%)",
        opacity: entered ? 0.15 : 0, transition: "opacity 1.5s ease 1s",
      }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="55" fill="none" stroke={GOLD} strokeWidth="0.5" strokeDasharray="4 6"/>
          <circle cx="60" cy="60" r="42" fill="none" stroke={GOLD} strokeWidth="0.3" strokeDasharray="2 4"/>
          {[0,60,120,180,240,300].map(deg => (
            <circle key={deg} cx={60 + 55 * Math.cos(deg * Math.PI / 180)}
              cy={60 + 55 * Math.sin(deg * Math.PI / 180)} r="2" fill={GOLD}/>
          ))}
        </svg>
      </div>
    </div>
  );
}

function StatsBar() {
  return (
    <div style={{
      display: "flex", justifyContent: "center",
      gap: 0, borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`,
      background: SURFACE,
      padding: "32px 40px",
      flexWrap: "wrap",
    }}>
      {STATS.map((s, i) => (
        <div key={s.label} style={{
          textAlign: "center", padding: "0 60px",
          borderRight: i < STATS.length - 1 ? `1px solid ${BORDER}` : "none",
        }}>
          <div style={{
            fontFamily: "Cinzel, serif", fontSize: 36, fontWeight: 700,
            color: GOLD, lineHeight: 1,
          }}>{s.value}</div>
          <div style={{
            fontFamily: "DM Sans, sans-serif", fontSize: 12,
            color: TEXT_MUTED, marginTop: 6, letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function DashboardMockup() {
  const [activeTab, setActiveTab] = useState("Chapter 12 — The Sealed Site");
  const chapters = [
    { name: "Prologue", status: "done", words: 1240 },
    { name: "Ch. 1 — The Null", status: "done", words: 3480 },
    { name: "Ch. 2 — Embers", status: "done", words: 2910 },
    { name: "Ch. 11 — The Scorched", status: "revised", words: 4200 },
    { name: "Ch. 12 — The Sealed Site", status: "drafting", words: 1850 },
    { name: "Ch. 13 — The Hoar", status: "outline", words: 0 },
  ];
  const statusColor = { done: "#5AE8A4", revised: CELESTIAL, drafting: GOLD, outline: TEXT_DIM };
  const statusLabel = { done: "Done", revised: "Revised", drafting: "Drafting", outline: "Outline" };

  return (
    <div style={{
      margin: "0 auto", maxWidth: 1100,
      borderRadius: 16, overflow: "hidden",
      border: `1px solid ${BORDER}`,
      boxShadow: `0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,168,76,0.06)`,
      background: SURFACE,
      display: "flex", flexDirection: "column",
    }}>
      {/* Titlebar */}
      <div style={{
        height: 38, background: "#09090F",
        borderBottom: `1px solid ${BORDER}`,
        display: "flex", alignItems: "center", padding: "0 16px", gap: 8,
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }}/>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }}/>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }}/>
        <span style={{
          marginLeft: 16, fontFamily: "DM Sans, sans-serif",
          fontSize: 12, color: TEXT_DIM, letterSpacing: "0.04em",
        }}>LOREWRIGHT — The Last Snowshade / Book I</span>
        <span style={{ marginLeft: "auto", fontFamily: "DM Sans, sans-serif", fontSize: 11, color: TEXT_DIM }}>
          ⌘S Auto-saved 2s ago
        </span>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 520 }}>
        {/* Sidebar */}
        <div style={{
          width: 52, background: "#07070E",
          borderRight: `1px solid ${BORDER}`,
          display: "flex", flexDirection: "column",
          alignItems: "center", padding: "16px 0", gap: 20,
        }}>
          {[
            { icon: "✍", active: true, color: GOLD },
            { icon: "⚔", active: false, color: CELESTIAL },
            { icon: "🌍", active: false, color: "#5AE8A4" },
            { icon: "✦", active: false, color: "#C07AE8" },
            { icon: "📅", active: false, color: EMBER },
            { icon: "📜", active: false, color: "#E85A8A" },
            { icon: "🧠", active: false, color: "#5AE8A4" },
            { icon: "💎", active: false, color: GOLD },
          ].map((item, i) => (
            <div key={i} style={{
              width: 34, height: 34, borderRadius: 8,
              background: item.active ? `rgba(201,168,76,0.15)` : "transparent",
              border: item.active ? `1px solid rgba(201,168,76,0.3)` : "1px solid transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, cursor: "pointer",
              filter: item.active ? "none" : "grayscale(0.7) opacity(0.5)",
            }}>{item.icon}</div>
          ))}
          <div style={{ marginTop: "auto" }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: `linear-gradient(135deg, ${GOLD_DIM}, ${GOLD})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Cinzel, serif", fontSize: 11, fontWeight: 700, color: "#0A0808",
            }}>F</div>
          </div>
        </div>

        {/* Chapter List */}
        <div style={{
          width: 200, borderRight: `1px solid ${BORDER}`,
          background: "#09090F", display: "flex", flexDirection: "column",
        }}>
          <div style={{
            padding: "14px 14px 10px",
            borderBottom: `1px solid ${BORDER}`,
          }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 10,
              color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.1em",
              marginBottom: 4,
            }}>Chapters</div>
            <div style={{
              fontFamily: "Cinzel, serif", fontSize: 11, color: TEXT_MUTED,
              letterSpacing: "0.03em",
            }}>The Last Snowshade</div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
            {chapters.map((ch) => (
              <div key={ch.name} onClick={() => setActiveTab(ch.name)} style={{
                padding: "9px 14px", cursor: "pointer",
                background: activeTab === ch.name ? `rgba(201,168,76,0.1)` : "transparent",
                borderLeft: activeTab === ch.name ? `2px solid ${GOLD}` : "2px solid transparent",
                transition: "all 0.15s",
              }}>
                <div style={{
                  fontFamily: "DM Sans, sans-serif", fontSize: 11,
                  color: activeTab === ch.name ? TEXT : TEXT_MUTED,
                  lineHeight: 1.3, fontWeight: activeTab === ch.name ? 500 : 400,
                }}>{ch.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                  <div style={{
                    width: 5, height: 5, borderRadius: "50%",
                    background: statusColor[ch.status],
                  }}/>
                  <span style={{
                    fontFamily: "DM Sans, sans-serif", fontSize: 9,
                    color: statusColor[ch.status], textTransform: "uppercase", letterSpacing: "0.08em",
                  }}>{statusLabel[ch.status]}</span>
                  {ch.words > 0 && <span style={{
                    marginLeft: "auto", fontFamily: "DM Sans, sans-serif",
                    fontSize: 9, color: TEXT_DIM,
                  }}>{ch.words.toLocaleString()}w</span>}
                </div>
              </div>
            ))}
          </div>
          {/* Progress */}
          <div style={{
            padding: 12, borderTop: `1px solid ${BORDER}`,
            background: SURFACE,
          }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 9,
              color: TEXT_DIM, marginBottom: 6, display: "flex", justifyContent: "space-between",
            }}>
              <span>DAILY GOAL</span><span style={{ color: GOLD }}>1,850 / 2,000</span>
            </div>
            <div style={{ height: 3, background: BORDER, borderRadius: 2 }}>
              <div style={{ height: "100%", width: "92%", background: `linear-gradient(to right, ${GOLD_DIM}, ${GOLD})`, borderRadius: 2 }}/>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 6, marginTop: 8,
            }}>
              <span style={{ fontSize: 14 }}>🔥</span>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 10, color: EMBER }}>
                23-day streak
              </span>
            </div>
          </div>
        </div>

        {/* Editor */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: SURFACE }}>
          {/* Editor toolbar */}
          <div style={{
            height: 38, borderBottom: `1px solid ${BORDER}`,
            display: "flex", alignItems: "center", padding: "0 20px", gap: 16,
          }}>
            {["B", "I", "H1", "H2", "—"].map(t => (
              <span key={t} style={{
                fontFamily: "DM Sans, sans-serif", fontSize: 12,
                color: TEXT_DIM, cursor: "pointer", padding: "2px 4px",
              }}>{t}</span>
            ))}
            <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
              <span style={{
                fontFamily: "DM Sans, sans-serif", fontSize: 10,
                color: TEXT_DIM, background: SURFACE2, padding: "3px 10px",
                borderRadius: 4,
              }}>Focus Mode</span>
              <span style={{
                fontFamily: "DM Sans, sans-serif", fontSize: 10,
                color: EMBER, background: "rgba(232,130,74,0.12)", padding: "3px 10px",
                borderRadius: 4, border: `1px solid rgba(232,130,74,0.2)`,
              }}>⏱ Sprint: 12:47</span>
            </div>
          </div>
          {/* Fake document */}
          <div style={{ flex: 1, padding: "32px 48px", overflowY: "auto" }}>
            <div style={{
              fontFamily: "Cinzel, serif", fontSize: 22,
              color: TEXT, letterSpacing: "0.04em",
              marginBottom: 8, fontWeight: 600,
            }}>Chapter 12 — The Sealed Site</div>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 11,
              color: TEXT_DIM, marginBottom: 28,
              display: "flex", gap: 16,
            }}>
              <span>POV: Luna</span>
              <span>·</span>
              <span style={{ color: statusColor.drafting }}>Drafting</span>
              <span>·</span>
              <span>1,850 words</span>
            </div>
            {[
              "The seals were still holding.",
              "Luna pressed her palm flat against the cold stone of the archway and felt nothing — no give, no breath, no whisper of what lay on the other side. That was the point. The empire had built this place to stay shut forever, and she was here to make sure it did.",
              "Mishar circled the outer perimeter for the third time, his great pale shape moving between the pine trunks like fog given weight. She tracked him without looking. She always knew where he was.",
              "The others should be at the decoy site by now.",
              "She did not let herself think beyond that.",
            ].map((line, i) => (
              <p key={i} style={{
                fontFamily: i === 0 || i === 3 ? "EB Garamond, serif" : "EB Garamond, serif",
                fontSize: i === 0 || i === 3 ? 17 : 17,
                color: i === 0 || i === 3 ? TEXT : "rgba(240,235,224,0.8)",
                lineHeight: 1.85,
                marginBottom: i === 3 ? 24 : 18,
                fontStyle: i === 0 || i === 3 ? "italic" : "normal",
                fontWeight: i === 0 ? 500 : 400,
              }}>{line}</p>
            ))}
            {/* Cursor blink */}
            <span style={{
              display: "inline-block", width: 2, height: 18,
              background: GOLD, marginTop: 2,
              animation: "twinkle 1s ease-in-out infinite",
            }}/>
          </div>
        </div>

        {/* Right Context Panel */}
        <div style={{
          width: 220, borderLeft: `1px solid ${BORDER}`,
          background: "#09090F",
          display: "flex", flexDirection: "column",
        }}>
          <div style={{
            padding: "12px 14px",
            borderBottom: `1px solid ${BORDER}`,
            fontFamily: "DM Sans, sans-serif", fontSize: 10,
            color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.1em",
          }}>Scene Context</div>
          
          {/* POV Character */}
          <div style={{ padding: 14, borderBottom: `1px solid ${BORDER}` }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 9,
              color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10,
            }}>POV Character</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: `linear-gradient(135deg, #1A2040, #2A3060)`,
                border: `1px solid ${CELESTIAL}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Cinzel, serif", fontSize: 14, color: CELESTIAL,
              }}>L</div>
              <div>
                <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 12, color: TEXT, fontWeight: 500 }}>Luna</div>
                <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 10, color: TEXT_DIM }}>The Hoar · Uprooted</div>
              </div>
            </div>
            <div style={{
              marginTop: 10, padding: "6px 10px",
              background: SURFACE2, borderRadius: 6,
              fontFamily: "EB Garamond, serif", fontSize: 11,
              color: TEXT_MUTED, fontStyle: "italic", lineHeight: 1.5,
            }}>"Speaks in half-sentences. Doesn't finish thoughts she considers obvious."</div>
          </div>

          {/* Snowshade */}
          <div style={{ padding: 14, borderBottom: `1px solid ${BORDER}` }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 9,
              color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8,
            }}>Snowshade Present</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>🐺</span>
              <div>
                <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 12, color: TEXT, fontWeight: 500 }}>Mishar</div>
                <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 10, color: TEXT_DIM }}>Permanently bonded · Pale wolf-form</div>
              </div>
            </div>
          </div>

          {/* Lore Alert */}
          <div style={{ padding: 14, borderBottom: `1px solid ${BORDER}` }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 9,
              color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8,
            }}>Lore Alerts</div>
            <div style={{
              padding: "8px 10px",
              background: "rgba(232,130,74,0.08)",
              border: `1px solid rgba(232,130,74,0.2)`,
              borderRadius: 6,
            }}>
              <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 10, color: EMBER, marginBottom: 2, fontWeight: 500 }}>
                ⚠ Consistency Check
              </div>
              <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 10, color: TEXT_MUTED, lineHeight: 1.4 }}>
                Seal described as "cold stone" — Ch. 4 referred to it as iron-bound wood.
              </div>
            </div>
          </div>

          {/* Word stats */}
          <div style={{ padding: 14, marginTop: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em" }}>Session</span>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD, fontWeight: 600 }}>847 words</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em" }}>Manuscript</span>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, color: TEXT_MUTED }}>68,420 words</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.08em" }}>Est. finish</span>
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, color: TEXT_MUTED }}>47 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturesSection() {
  const [active, setActive] = useState(0);
  const feat = FEATURES[active];

  return (
    <div style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{
          fontFamily: "DM Sans, sans-serif", fontSize: 11,
          color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 16,
        }}>Every Tool. One Platform.</div>
        <h2 style={{
          fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 4vw, 46px)",
          fontWeight: 700, color: TEXT, letterSpacing: "0.02em", lineHeight: 1.15,
        }}>Built for the scale of your vision.</h2>
      </div>

      {/* Feature tabs */}
      <div style={{
        display: "flex", gap: 8, marginBottom: 48,
        flexWrap: "wrap", justifyContent: "center",
      }}>
        {FEATURES.map((f, i) => (
          <button key={f.id} className={`lw-tab ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
            style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 13, fontWeight: 500,
              color: active === i ? f.color : TEXT_MUTED,
              background: active === i ? `rgba(201,168,76,0.08)` : "transparent",
              border: `1px solid ${active === i ? "rgba(201,168,76,0.3)" : BORDER}`,
              borderRadius: 8, padding: "8px 20px", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
              transition: "all 0.2s",
            }}>
            <span style={{ fontSize: 14 }}>{f.icon}</span>{f.label}
          </button>
        ))}
      </div>

      {/* Feature detail */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 48,
        alignItems: "center",
        background: SURFACE,
        border: `1px solid ${BORDER}`,
        borderRadius: 16, padding: 48,
        position: "relative", overflow: "hidden",
      }}>
        {/* BG accent */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 400, height: 400,
          background: `radial-gradient(circle, ${feat.color}08 0%, transparent 70%)`,
          pointerEvents: "none",
        }}/>

        <div>
          <div className="lw-feature-icon" style={{
            fontSize: 52, marginBottom: 24,
          }}>{feat.icon}</div>
          <h3 style={{
            fontFamily: "Cinzel, serif", fontSize: 26, fontWeight: 700,
            color: TEXT, lineHeight: 1.2, letterSpacing: "0.02em",
            marginBottom: 16,
          }}>{feat.headline}</h3>
          <p style={{
            fontFamily: "EB Garamond, serif", fontSize: 17,
            color: TEXT_MUTED, lineHeight: 1.75, marginBottom: 32,
          }}>{feat.sub}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {feat.tags.map(t => (
              <span key={t} className="lw-tag" style={{
                fontFamily: "DM Sans, sans-serif", fontSize: 11,
                color: feat.color, background: `${feat.color}14`,
                border: `1px solid ${feat.color}30`,
                borderRadius: 20, padding: "4px 12px",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Mini preview placeholder — abstract art */}
        <div style={{
          borderRadius: 12, overflow: "hidden",
          border: `1px solid ${BORDER}`,
          background: SURFACE2,
          height: 320,
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative",
        }}>
          {active === 0 && <WritingPreview />}
          {active === 1 && <CharacterPreview />}
          {active === 2 && <WorldPreview />}
          {active === 3 && <MagicPreview />}
          {active === 4 && <PlotPreview />}
        </div>
      </div>
    </div>
  );
}

function WritingPreview() {
  return (
    <div style={{ width: "100%", height: "100%", padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
      {[80, 60, 90, 45, 70, 35, 80].map((w, i) => (
        <div key={i} style={{
          height: i === 0 ? 6 : 3,
          width: `${w}%`,
          background: i === 0 ? `linear-gradient(to right, ${GOLD}, ${GOLD_DIM})` :
            i % 3 === 0 ? BORDER : `rgba(240,235,224,0.1)`,
          borderRadius: 4,
        }}/>
      ))}
      <div style={{ marginTop: "auto", display: "flex", gap: 16, alignItems: "center" }}>
        <div style={{
          background: `rgba(201,168,76,0.12)`, border: `1px solid ${GOLD_DIM}`,
          borderRadius: 6, padding: "6px 14px",
          fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD,
        }}>⏱ Sprint Active</div>
        <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, color: TEXT_DIM }}>847 words this session</span>
      </div>
    </div>
  );
}

function CharacterPreview() {
  const chars = [
    { name: "Luna", faction: "Uprooted", color: CELESTIAL, x: 50, y: 50 },
    { name: "Nafyr", faction: "The Null", color: GOLD, x: 20, y: 25 },
    { name: "Raika", faction: "Scorched", color: EMBER, x: 78, y: 20 },
    { name: "Rina", faction: "Empire", color: "#C07AE8", x: 80, y: 72 },
    { name: "Mishar", faction: "Snowshade", color: "#5AE8A4", x: 25, y: 72 },
  ];
  const connections = [
    [0,1,"bond"], [0,4,"bond"], [2,3,"forbidden"], [1,2,"tension"], [0,2,"alliance"],
  ];
  const connColor = { bond: CELESTIAL, forbidden: EMBER, tension: GOLD_DIM, alliance: "#5AE8A4" };
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 280">
      {connections.map(([a,b,type], i) => {
        const ca = chars[a], cb = chars[b];
        return (
          <line key={i}
            x1={ca.x * 4} y1={ca.y * 2.8}
            x2={cb.x * 4} y2={cb.y * 2.8}
            stroke={connColor[type]} strokeWidth="1.5"
            strokeOpacity="0.4" strokeDasharray={type === "forbidden" ? "4,3" : "none"}
          />
        );
      })}
      {chars.map((c, i) => (
        <g key={i}>
          <circle cx={c.x * 4} cy={c.y * 2.8} r="22"
            fill={`${c.color}20`} stroke={c.color} strokeWidth="1.5" strokeOpacity="0.6"/>
          <text x={c.x * 4} y={c.y * 2.8 - 2}
            textAnchor="middle" dominantBaseline="middle"
            fill={c.color} fontSize="11" fontFamily="Cinzel, serif" fontWeight="600">
            {c.name}
          </text>
          <text x={c.x * 4} y={c.y * 2.8 + 11}
            textAnchor="middle"
            fill={c.color} fontSize="7" fontFamily="DM Sans, sans-serif" opacity="0.6">
            {c.faction}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WorldPreview() {
  const entries = [
    { label: "Dekya Empire", type: "Kingdom", depth: 0 },
    { label: "The Capital — Vel Varen", type: "City", depth: 1 },
    { label: "The Uprooted Territories", type: "Kingdom", depth: 0 },
    { label: "The Sealed Site", type: "Location", depth: 1 },
    { label: "The Snowshade Covenant", type: "Religion", depth: 0 },
    { label: "Bloodhain — Inherited Power", type: "Magic Source", depth: 0 },
  ];
  return (
    <div style={{ width: "100%", height: "100%", padding: 24 }}>
      {entries.map((e, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "7px 0",
          paddingLeft: e.depth * 16,
          borderBottom: `1px solid ${BORDER}`,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: 1, background: "#5AE8A410", border: "1px solid #5AE8A430" }}/>
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 12, color: TEXT, flex: 1 }}>{e.label}</span>
          <span style={{
            fontFamily: "DM Sans, sans-serif", fontSize: 9,
            color: "#5AE8A4", background: "#5AE8A410",
            border: "1px solid #5AE8A420", borderRadius: 10,
            padding: "2px 8px", textTransform: "uppercase", letterSpacing: "0.06em",
          }}>{e.type}</span>
        </div>
      ))}
    </div>
  );
}

function MagicPreview() {
  const rules = [
    { label: "Source", value: "Bloodhain — inherited lineage", color: "#C07AE8" },
    { label: "Cost", value: "Physical deterioration / memory loss", color: EMBER },
    { label: "Forbidden", value: "Unbound summonings", color: "#E85A5A" },
    { label: "Rarity", value: "Snowshade bonding (1 in 10,000)", color: GOLD },
    { label: "Weakness", value: "Iron rings — complete suppression", color: TEXT_MUTED },
  ];
  return (
    <div style={{ width: "100%", height: "100%", padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontFamily: "Cinzel, serif", fontSize: 13, color: GOLD, marginBottom: 4, letterSpacing: "0.06em" }}>
        ✦ Bloodhain System
      </div>
      {rules.map((r) => (
        <div key={r.label} style={{
          background: SURFACE3, borderRadius: 6, padding: "8px 12px",
          borderLeft: `2px solid ${r.color}60`,
          display: "flex", gap: 10,
        }}>
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: r.color,
            textTransform: "uppercase", letterSpacing: "0.08em", minWidth: 60, paddingTop: 1 }}>{r.label}</span>
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, color: TEXT_MUTED, lineHeight: 1.4 }}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function PlotPreview() {
  const beats = [
    { name: "Opening Image", status: "done", tension: 20 },
    { name: "Catalyst", status: "done", tension: 40 },
    { name: "Break Into Two", status: "done", tension: 55 },
    { name: "Midpoint", status: "done", tension: 72 },
    { name: "All Is Lost", status: "drafting", tension: 90 },
    { name: "Dark Night", status: "outline", tension: 85 },
    { name: "Finale", status: "outline", tension: 60 },
  ];
  const statusCol = { done: "#5AE8A4", drafting: GOLD, outline: TEXT_DIM };
  const max = 100;
  return (
    <div style={{ width: "100%", height: "100%", padding: 24 }}>
      <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: TEXT_DIM, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
        Tension Curve — Book I
      </div>
      {/* Bar chart */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80, marginBottom: 12 }}>
        {beats.map((b) => (
          <div key={b.name} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{
              width: "100%",
              height: `${b.tension}%`,
              background: b.status === "done" ? `linear-gradient(to top, ${GOLD_DIM}, ${GOLD}80)` :
                b.status === "drafting" ? `linear-gradient(to top, ${GOLD_DIM}40, ${GOLD}30)` :
                BORDER,
              borderRadius: "3px 3px 0 0",
              border: b.status === "drafting" ? `1px solid ${GOLD_DIM}` : "none",
              transition: "height 0.3s ease",
            }}/>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {beats.slice(0, 4).map(b => (
          <div key={b.name} style={{
            display: "flex", alignItems: "center", gap: 4,
          }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: statusCol[b.status] }}/>
            <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 9, color: TEXT_DIM }}>{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const prices = { Wanderer: "Free", Scribe: annual ? "$79/yr" : "$9/mo", Archmage: annual ? "$159/yr" : "$19/mo" };

  return (
    <div style={{
      padding: "100px 60px",
      background: SURFACE,
      borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`,
    }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <div style={{
          fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD_DIM,
          textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 16,
        }}>Pricing</div>
        <h2 style={{
          fontFamily: "Cinzel, serif", fontSize: "clamp(26px, 3.5vw, 40px)",
          fontWeight: 700, color: TEXT, letterSpacing: "0.02em",
          marginBottom: 32,
        }}>Choose Your Path</h2>

        {/* Annual toggle */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 12,
          background: SURFACE2, borderRadius: 30, padding: "6px 6px 6px 18px",
          border: `1px solid ${BORDER}`,
        }}>
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: TEXT_MUTED }}>Monthly</span>
          <div onClick={() => setAnnual(!annual)} style={{
            width: 44, height: 24, borderRadius: 12,
            background: annual ? GOLD : BORDER,
            cursor: "pointer", position: "relative", transition: "background 0.3s",
          }}>
            <div style={{
              position: "absolute", top: 3, left: annual ? 23 : 3,
              width: 18, height: 18, borderRadius: "50%",
              background: annual ? "#0A0808" : SURFACE3,
              transition: "left 0.3s",
            }}/>
          </div>
          <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: annual ? GOLD : TEXT_MUTED, paddingRight: 12 }}>
            Annual
          </span>
          <span style={{
            fontFamily: "DM Sans, sans-serif", fontSize: 11, color: "#5AE8A4",
            background: "rgba(90,232,164,0.12)", border: "1px solid rgba(90,232,164,0.2)",
            borderRadius: 20, padding: "3px 12px",
          }}>Save 30%</span>
        </div>
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24, maxWidth: 1000, margin: "0 auto",
      }}>
        {PLANS.map((p, i) => (
          <div key={p.name} className="lw-plan-card" style={{
            background: BG,
            border: `1px solid ${p.border}`,
            borderRadius: 16, padding: 32,
            position: "relative",
            boxShadow: i === 1 ? `0 0 60px rgba(201,168,76,0.08)` : "none",
            transition: "transform 0.3s ease",
          }}>
            {p.badge && (
              <div style={{
                position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                fontFamily: "DM Sans, sans-serif", fontSize: 11, fontWeight: 600,
                color: "#0A0808", background: GOLD,
                borderRadius: 20, padding: "3px 16px", whiteSpace: "nowrap",
              }}>{p.badge}</div>
            )}
            <div style={{
              fontFamily: "Cinzel, serif", fontSize: 18, fontWeight: 700,
              color: p.color, letterSpacing: "0.06em", marginBottom: 8,
            }}>{p.name}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
              <span style={{
                fontFamily: "Cinzel, serif", fontSize: 36, fontWeight: 700,
                color: TEXT,
              }}>{prices[p.name]}</span>
              {prices[p.name] !== "Free" && (
                <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: TEXT_MUTED }}>
                  {annual ? "" : "/ month"}
                </span>
              )}
            </div>
            {prices[p.name] === "Free" && (
              <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: TEXT_DIM, marginBottom: 24 }}>Forever</div>
            )}
            <div style={{ height: 1, background: BORDER, margin: "20px 0 20px" }}/>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {p.features.map(f => (
                <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: p.color, fontSize: 12, marginTop: 1 }}>✓</span>
                  <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: TEXT_MUTED, lineHeight: 1.4 }}>{f}</span>
                </div>
              ))}
            </div>
            <button className="lw-cta" style={{
              width: "100%", padding: "13px", cursor: "pointer",
              fontFamily: "Cinzel, serif", fontSize: 12, fontWeight: 600,
              letterSpacing: "0.06em",
              color: p.ctaColor, background: p.ctaBg,
              border: `1px solid ${p.border}`, borderRadius: 8,
            }}>{p.cta}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function VaultSection() {
  const virals = [
    { icon: "🕸", title: "Relationship Web", desc: "One screenshot of a 20-character web goes viral in writing communities. No other tool makes this beautiful." },
    { icon: "🔥", title: "Writing Heatmap", desc: "Share your annual writing contribution grid. Dark, gold-tinged, framed with your novel's title." },
    { icon: "⚠", title: "Lore Consistency Alerts", desc: "\"Raika was described as left-handed in Ch.3 but drew her sword right-handed in Ch.12.\" Writers call this magic." },
    { icon: "📡", title: "World Bible Sharing", desc: "A read-only beautiful link to your entire world. Share with beta readers, editors, your fan community." },
  ];
  return (
    <div style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{
          fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD_DIM,
          textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 16,
        }}>Why Writers Stay</div>
        <h2 style={{
          fontFamily: "Cinzel, serif", fontSize: "clamp(26px, 3.5vw, 40px)",
          fontWeight: 700, color: TEXT, letterSpacing: "0.02em",
        }}>Features that become obsessions.</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
        {virals.map((v) => (
          <div key={v.title} style={{
            background: SURFACE, border: `1px solid ${BORDER}`,
            borderRadius: 12, padding: 32,
            display: "flex", gap: 20,
          }}>
            <div style={{ fontSize: 32, lineHeight: 1 }}>{v.icon}</div>
            <div>
              <div style={{
                fontFamily: "Cinzel, serif", fontSize: 17, fontWeight: 600,
                color: TEXT, marginBottom: 10, letterSpacing: "0.03em",
              }}>{v.title}</div>
              <p style={{
                fontFamily: "EB Garamond, serif", fontSize: 16,
                color: TEXT_MUTED, lineHeight: 1.7,
              }}>{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CTABanner() {
  return (
    <div style={{
      margin: "0 60px 80px", borderRadius: 20,
      background: `linear-gradient(135deg, #0F0F1A 0%, #14101A 50%, #0A0E1A 100%)`,
      border: `1px solid ${GOLD_DIM}40`,
      padding: "80px 60px", textAlign: "center",
      position: "relative", overflow: "hidden",
      boxShadow: `0 0 120px rgba(201,168,76,0.06) inset`,
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        width: 800, height: 800,
        background: `radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 60%)`,
        transform: "translate(-50%,-50%)", pointerEvents: "none",
      }}/>
      <div style={{
        fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD_DIM,
        textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 20,
      }}>Start Today</div>
      <h2 style={{
        fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 4vw, 52px)",
        fontWeight: 700, color: TEXT, lineHeight: 1.1,
        letterSpacing: "0.02em", marginBottom: 20,
      }}>Your world is waiting<br/>to be written.</h2>
      <p style={{
        fontFamily: "EB Garamond, serif", fontSize: 19,
        color: TEXT_MUTED, maxWidth: 500, margin: "0 auto 40px",
        lineHeight: 1.65, fontStyle: "italic",
      }}>
        Join thousands of fantasy authors who chose to stop managing chaos 
        and start building legends.
      </p>
      <button className="lw-cta" style={{
        fontFamily: "Cinzel, serif", fontSize: 14, fontWeight: 700,
        color: "#0A0808", background: GOLD,
        border: "none", borderRadius: 10,
        padding: "18px 52px", cursor: "pointer",
        letterSpacing: "0.1em", textTransform: "uppercase",
        boxShadow: `0 0 60px rgba(201,168,76,0.3), 0 4px 30px rgba(0,0,0,0.6)`,
        fontSize: 13,
      }}>Begin Your World — Free Forever</button>
    </div>
  );
}

function Footer() {
  const cols = [
    { title: "Product", links: ["Writing Studio", "Character Hub", "World Atlas", "Magic System", "Timeline", "Plot Architect"] },
    { title: "Tools", links: ["AI Intelligence", "Inspiration Vault", "Progress Center", "Export Tools", "Collaboration"] },
    { title: "Resources", links: ["Documentation", "Writing Community", "Changelog", "Blog", "Keyboard Shortcuts"] },
    { title: "Company", links: ["About", "Pricing", "Careers", "Privacy Policy", "Terms of Service"] },
  ];
  return (
    <footer style={{
      borderTop: `1px solid ${BORDER}`,
      padding: "60px 60px 40px",
    }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L16.5 9H24L18 13.5L20.5 20.5L14 16L7.5 20.5L10 13.5L4 9H11.5L14 2Z" fill={GOLD} opacity="0.9"/>
            </svg>
            <span style={{ fontFamily: "Cinzel, serif", fontSize: 15, fontWeight: 700, color: TEXT, letterSpacing: "0.08em" }}>LOREWRIGHT</span>
          </div>
          <p style={{ fontFamily: "EB Garamond, serif", fontSize: 15, color: TEXT_DIM, lineHeight: 1.7, maxWidth: 220 }}>
            Built for writers who build worlds. The ultimate fantasy author's workspace.
          </p>
        </div>
        {cols.map(c => (
          <div key={c.title}>
            <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, fontWeight: 600, color: TEXT, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>{c.title}</div>
            {c.links.map(l => (
              <div key={l} style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, color: TEXT_DIM, marginBottom: 10, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 12, color: TEXT_DIM }}>
          © 2025 LOREWRIGHT. All rights reserved.
        </span>
        <span style={{ fontFamily: "EB Garamond, serif", fontSize: 13, color: TEXT_DIM, fontStyle: "italic" }}>
          "Built for writers who build worlds."
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const stars = useStars(200);

  useEffect(() => {
    injectFonts();
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{
      background: BG, minHeight: "100vh", color: TEXT,
      fontFamily: "DM Sans, sans-serif",
      position: "relative",
    }}>
      {/* Global grain texture */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.4,
      }}/>

      <Navbar scrolled={scrolled} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Hero with stars */}
        <div style={{ position: "relative" }}>
          <StarField stars={stars} />
          <Hero />
        </div>

        <StatsBar />

        {/* Dashboard preview section */}
        <div style={{ padding: "100px 60px 60px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{
              fontFamily: "DM Sans, sans-serif", fontSize: 11, color: GOLD_DIM,
              textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 16,
            }}>The Writing Studio</div>
            <h2 style={{
              fontFamily: "Cinzel, serif", fontSize: "clamp(26px, 3.5vw, 42px)",
              fontWeight: 700, color: TEXT, letterSpacing: "0.02em",
            }}>Where your story lives.</h2>
          </div>
          <DashboardMockup />
        </div>

        <FeaturesSection />
        <PricingSection />
        <VaultSection />
        <CTABanner />
        <Footer />
      </div>
    </div>
  );
}
