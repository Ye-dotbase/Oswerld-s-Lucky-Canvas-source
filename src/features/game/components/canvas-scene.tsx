"use client";

import { OswerldMini } from "@/features/game/components/oswerld-svg";

/**
 * CanvasScene — story illustrations that reveal as paint fills.
 * Each tier is a chapter in Oswerld's origin story.
 * Elements appear ghostly at low fill and solidify as progress increases.
 * progress = 0–100
 */

interface SceneProps {
  progress: number;
  isGoldenMode: boolean;
}

function r(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas 1 — "Rough Sketch"
// A void. A single drop of ink falls from nothing. Oswerld doesn't exist yet —
// only his shadow, emerging at the very end.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene_RoughSketch({ progress, isGoldenMode: g }: SceneProps) {
  const sky     = r(progress, 0, 20);
  const horizon = r(progress, 10, 35);
  const drop    = r(progress, 15, 50);
  const impact  = r(progress, 45, 65);
  const ripple1 = r(progress, 50, 72);
  const ripple2 = r(progress, 60, 80);
  const splat   = r(progress, 62, 82);
  const shadow  = r(progress, 72, 92);
  const label   = r(progress, 82, 98);

  const ink = g ? "#c9a84c" : "#e8e6e0";
  const dim = g ? "rgba(201,168,76,0.35)" : "#4a5e72";

  return (
    <svg viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:"100%", height:"100%", position:"absolute", inset:0 }}>

      {/* Sky / void gradient */}
      <rect x="0" y="0" width="164" height="164"
        fill={g ? "rgba(201,168,76,0.03)" : "rgba(14,21,32,0.6)"}
        opacity={sky} />

      {/* Horizon line — the world edge */}
      <line x1="0" y1="118" x2="164" y2="118"
        stroke={dim} strokeWidth="0.6" strokeDasharray="3 5"
        opacity={horizon * 0.45} />

      {/* Distant empty landscape — faint ruled lines */}
      {[6, 12, 18].map((dy, i) => (
        <line key={i} x1="20" y1={118 + dy} x2="144" y2={118 + dy}
          stroke={dim} strokeWidth="0.3" opacity={horizon * (0.15 - i * 0.03)} />
      ))}

      {/* The falling drop */}
      <ellipse
        cx="82"
        cy={18 + drop * 88}
        rx={2 + drop * 0.5}
        ry={4 + drop * 2}
        fill={ink}
        opacity={drop * 0.9}
      />
      {/* Stretch tail */}
      <line x1="82" y1="18" x2="82" y2={18 + drop * 78}
        stroke={ink} strokeWidth="0.7" opacity={drop * 0.25} />

      {/* Impact splash */}
      {splat > 0 && (
        <>
          {[[-18,-6],[-10,-10],[10,-11],[18,-5],[-14,4],[14,5],[-6,-13],[7,-13]].map(([dx, dy], i) => {
            const p = Math.min(1, splat * 1.5 - i * 0.1);
            return p > 0 ? (
              <ellipse key={i}
                cx={82 + dx! * splat} cy={118 + dy! * splat}
                rx={0.8 + (i % 3) * 0.4} ry={0.7 + (i % 3) * 0.3}
                fill={ink} opacity={p * 0.55}
              />
            ) : null;
          })}
          {/* Main puddle */}
          <ellipse cx="82" cy="118" rx={impact * 8} ry={impact * 2.5}
            fill={g ? "rgba(201,168,76,0.12)" : "rgba(14,14,14,0.6)"}
            opacity={impact * 0.8} />
        </>
      )}

      {/* Ripple rings */}
      <ellipse cx="82" cy="118" rx={ripple1 * 28} ry={ripple1 * 8}
        stroke={g ? "#c9a84c" : "#8a9bb0"} strokeWidth="0.6" fill="none"
        opacity={ripple1 * 0.4 * (1 - ripple1 * 0.5)} />
      <ellipse cx="82" cy="118" rx={ripple2 * 46} ry={ripple2 * 13}
        stroke={g ? "#c9a84c" : "#8a9bb0"} strokeWidth="0.35" fill="none"
        opacity={ripple2 * 0.25 * (1 - ripple2 * 0.6)} />

      {/* Oswerld's shadow — he's about to be born */}
      {shadow > 0 && (
        <>
          <ellipse cx="82" cy="118" rx={shadow * 14} ry={shadow * 3.5}
            fill={g ? "rgba(201,168,76,0.2)" : "rgba(0,0,0,0.5)"}
            opacity={shadow * 0.7} />
          {/* Ghost silhouette — barely visible */}
          <OswerldMini x={82} y={78} size={52 * shadow}
            expression="surprised" isGoldenMode={g}
            opacity={shadow * 0.15} />
        </>
      )}

      <text x="82" y="148" textAnchor="middle"
        fill={g ? "#c9a84c" : "#6b9fd4"}
        fontSize="7" fontFamily="Georgia, serif" fontStyle="italic"
        opacity={label * 0.6} letterSpacing="1.2">
        the beginning
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas 2 — "Ink Study"
// Oswerld materialises for the first time, staring at a mysterious door.
// He painted over it once. He doesn't remember why.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene_InkStudy({ progress, isGoldenMode: g }: SceneProps) {
  const floor   = r(progress, 0,  25);
  const door    = r(progress, 10, 45);
  const doorFill= r(progress, 25, 55);
  const hinges  = r(progress, 35, 55);
  const handle  = r(progress, 45, 65);
  const crack   = r(progress, 55, 78);
  const oswerld = r(progress, 50, 78);
  const beyond  = r(progress, 60, 85);
  const label   = r(progress, 80, 97);

  const ink = g ? "#c9a84c" : "#e8e6e0";

  return (
    <svg viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:"100%", height:"100%", position:"absolute", inset:0 }}>

      {/* Floor */}
      <line x1="0" y1="130" x2="164" y2="130"
        stroke={g ? "rgba(201,168,76,0.3)" : "#2d3f52"} strokeWidth="0.5"
        opacity={floor * 0.5} />
      {/* Floor perspective lines */}
      <line x1="82" y1="130" x2="20" y2="164"
        stroke={g ? "rgba(201,168,76,0.15)" : "#1e2d3d"} strokeWidth="0.4"
        opacity={floor * 0.3} />
      <line x1="82" y1="130" x2="144" y2="164"
        stroke={g ? "rgba(201,168,76,0.15)" : "#1e2d3d"} strokeWidth="0.4"
        opacity={floor * 0.3} />

      {/* Door frame */}
      <rect x="52" y="34" width="56" height="96"
        stroke={ink} strokeWidth={door * 2} fill="none"
        opacity={door * 0.85} />
      {/* Door panels (inset detail) */}
      <rect x="57" y="40" width="44" height="38"
        stroke={ink} strokeWidth={door * 0.8} fill="none"
        opacity={door * 0.35} />
      <rect x="57" y="84" width="44" height="38"
        stroke={ink} strokeWidth={door * 0.8} fill="none"
        opacity={door * 0.35} />

      {/* Dark beyond the door */}
      <rect x="53" y="35" width="54" height="94"
        fill={g ? "rgba(201,168,76,0.05)" : "rgba(8,12,20,0.9)"}
        opacity={doorFill * 0.95} />

      {/* Something glowing beyond */}
      {beyond > 0 && (
        <ellipse cx="80" cy="82" rx={beyond * 18} ry={beyond * 22}
          fill={g ? "rgba(201,168,76,0.08)" : "rgba(107,159,212,0.06)"}
          opacity={beyond} />
      )}

      {/* Hinges */}
      {hinges > 0 && (
        <>
          <rect x="52" y="50" width={5 * hinges} height="10" rx="1"
            fill={ink} opacity={hinges * 0.6} />
          <rect x="52" y="104" width={5 * hinges} height="10" rx="1"
            fill={ink} opacity={hinges * 0.6} />
        </>
      )}

      {/* Handle */}
      {handle > 0 && (
        <>
          <circle cx="98" cy="85" r={3.5 * handle}
            stroke={ink} strokeWidth="1.2" fill="none" opacity={handle * 0.85} />
          <line x1="98" y1={85 + 3.5 * handle} x2="98" y2={85 + 8 * handle}
            stroke={ink} strokeWidth="1.2" opacity={handle * 0.7} />
        </>
      )}

      {/* Crack from handle — something tried to get out */}
      {crack > 0 && (
        <>
          <path d={`M 98 85 l ${crack * 10} ${crack * -7} l ${crack * 4} ${crack * 3}`}
            stroke={g ? "#c9a84c" : "#8b3a3a"} strokeWidth="0.8" fill="none"
            opacity={crack * 0.55} strokeLinecap="round"/>
          <path d={`M 98 85 l ${crack * -7} ${crack * 5}`}
            stroke={g ? "#c9a84c" : "#8b3a3a"} strokeWidth="0.6" fill="none"
            opacity={crack * 0.4} strokeLinecap="round"/>
          <path d={`M 98 85 l ${crack * 2} ${crack * 9}`}
            stroke={g ? "#c9a84c" : "#8b3a3a"} strokeWidth="0.5" fill="none"
            opacity={crack * 0.3} strokeLinecap="round"/>
        </>
      )}

      {/* Oswerld — small, looking at the door, curious + a bit lost */}
      {oswerld > 0 && (
        <OswerldMini x={30} y={112} size={42 * oswerld}
          facing="right" expression="idle" isGoldenMode={g}
          opacity={oswerld * 0.88} />
      )}

      <text x="82" y="152" textAnchor="middle"
        fill={g ? "#c9a84c" : "#6b9fd4"}
        fontSize="7" fontFamily="Georgia, serif" fontStyle="italic"
        opacity={label * 0.6} letterSpacing="1.2">
        a door he painted over
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas 3 — "Wash & Shadow"
// Oswerld stands in a grey field, holding his hands out.
// Ink drips from them. He does not understand what he is.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene_WashAndShadow({ progress, isGoldenMode: g }: SceneProps) {
  const ground  = r(progress, 0,  25);
  const sky2    = r(progress, 5,  30);
  const oswerld = r(progress, 15, 55);
  const hands   = r(progress, 40, 65);
  const drips   = r(progress, 52, 75);
  const puddle  = r(progress, 62, 82);
  const question= r(progress, 70, 90);
  const label   = r(progress, 80, 97);

  const ink = g ? "#c9a84c" : "#e8e6e0";

  return (
    <svg viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:"100%", height:"100%", position:"absolute", inset:0 }}>

      {/* Sky wash — pale grey gradient */}
      <rect x="0" y="0" width="164" height="115"
        fill={g ? "rgba(201,168,76,0.04)" : "rgba(12,18,28,0.5)"}
        opacity={sky2} />

      {/* Ground plane */}
      <rect x="0" y="115" width="164" height="49"
        fill={g ? "rgba(201,168,76,0.06)" : "rgba(10,14,22,0.7)"}
        opacity={ground} />
      <line x1="0" y1="115" x2="164" y2="115"
        stroke={g ? "rgba(201,168,76,0.3)" : "#2d3f52"} strokeWidth="0.6"
        opacity={ground * 0.6} />

      {/* Shadow under Oswerld */}
      <ellipse cx="82" cy="115" rx={ground * 22} ry={ground * 4.5}
        fill="rgba(0,0,0,0.4)" opacity={ground * 0.7} />

      {/* Oswerld — centre, arms raised and open, looking at hands */}
      {oswerld > 0 && (
        <OswerldMini x={82} y={100} size={70 * oswerld}
          facing="right" expression="surprised" isGoldenMode={g}
          opacity={oswerld * 0.9} />
      )}

      {/* Ink drips from extended hands */}
      {drips > 0 && (
        <>
          {/* Left hand drip */}
          <line x1={58} y1={100} x2={58} y2={100 + drips * 16}
            stroke={g ? "#c9a84c" : "#0d0d0d"} strokeWidth="2"
            opacity={drips * 0.75} strokeLinecap="round"/>
          <ellipse cx={58} cy={100 + drips * 16}
            rx={2.5 * drips} ry={drips * 2}
            fill={g ? "#c9a84c" : "#0d0d0d"} opacity={drips * 0.65} />

          {/* Right hand drip */}
          <line x1={106} y1={100} x2={106} y2={100 + drips * 14}
            stroke={g ? "#c9a84c" : "#0d0d0d"} strokeWidth="2"
            opacity={drips * 0.7} strokeLinecap="round"/>
          <ellipse cx={106} cy={100 + drips * 14}
            rx={2.5 * drips} ry={drips * 1.8}
            fill={g ? "#c9a84c" : "#0d0d0d"} opacity={drips * 0.6} />
        </>
      )}

      {/* Ink puddle on ground */}
      {puddle > 0 && (
        <>
          <ellipse cx={58} cy={116} rx={puddle * 8} ry={puddle * 2.5}
            fill={g ? "rgba(201,168,76,0.2)" : "rgba(8,8,8,0.6)"}
            opacity={puddle * 0.8} />
          <ellipse cx={106} cy={116} rx={puddle * 7} ry={puddle * 2}
            fill={g ? "rgba(201,168,76,0.2)" : "rgba(8,8,8,0.5)"}
            opacity={puddle * 0.7} />
        </>
      )}

      {/* Floating question marks */}
      {question > 0 && (
        <>
          <text x="40" y={75 - question * 8} textAnchor="middle"
            fill={ink} fontSize="10" fontFamily="Georgia, serif"
            opacity={question * 0.3}>?</text>
          <text x="118" y={70 - question * 6} textAnchor="middle"
            fill={ink} fontSize="8" fontFamily="Georgia, serif"
            opacity={question * 0.2}>?</text>
          <text x="82" y={48 - question * 4} textAnchor="middle"
            fill={ink} fontSize="7" fontFamily="Georgia, serif"
            opacity={question * 0.15}>?</text>
        </>
      )}

      <text x="82" y="152" textAnchor="middle"
        fill={g ? "#c9a84c" : "#6b9fd4"}
        fontSize="7" fontFamily="Georgia, serif" fontStyle="italic"
        opacity={label * 0.6} letterSpacing="1.2">
        what am I made of
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas 4 — "The Living Canvas"
// A canvas within the canvas paints itself.
// Oswerld watches, brush raised but frozen. The painting moves without him.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene_LivingCanvas({ progress, isGoldenMode: g }: SceneProps) {
  const frame     = r(progress, 0,  30);
  const glow      = r(progress, 20, 55);
  const stroke1   = r(progress, 18, 42);
  const stroke2   = r(progress, 28, 52);
  const stroke3   = r(progress, 38, 62);
  const stroke4   = r(progress, 48, 70);
  const brushFloat= r(progress, 50, 75);
  const oswerld   = r(progress, 40, 70);
  const aura      = r(progress, 58, 82);
  const label     = r(progress, 78, 97);

  const ink = g ? "#c9a84c" : "#e8e6e0";
  const glowC = g ? "rgba(201,168,76,0.15)" : "rgba(107,159,212,0.1)";

  return (
    <svg viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:"100%", height:"100%", position:"absolute", inset:0 }}>

      {/* Inner canvas — wooden frame */}
      {/* Frame bars */}
      <rect x="42" y="20" width="72" height="90"
        stroke={g ? "#8a6030" : "#5c4122"} strokeWidth={frame * 6} fill="none"
        opacity={frame * 0.7} />
      {/* Canvas surface */}
      <rect x="46" y="24" width="64" height="82"
        fill={g ? "rgba(201,168,76,0.05)" : "rgba(14,21,32,0.8)"}
        opacity={frame * 0.95} />

      {/* Inner canvas glow */}
      <rect x="46" y="24" width="64" height="82"
        fill={glowC} opacity={glow * 0.8} />

      {/* Self-painting strokes on the inner canvas */}
      <line x1="52" y1="42" x2={52 + stroke1 * 42} y2={40 + stroke1 * 2}
        stroke={g ? "rgba(201,168,76,0.6)" : "#8a9bb0"} strokeWidth="1.5"
        strokeLinecap="round" opacity={stroke1 * 0.7} />
      <line x1="54" y1="54" x2={54 + stroke2 * 38} y2={52 + stroke2 * 4}
        stroke={g ? "rgba(201,168,76,0.6)" : "#8a9bb0"} strokeWidth="1.5"
        strokeLinecap="round" opacity={stroke2 * 0.65} />
      <line x1="56" y1="66" x2={56 + stroke3 * 34} y2={65 + stroke3 * 3}
        stroke={g ? "rgba(201,168,76,0.5)" : "#6b7f94"} strokeWidth="1.2"
        strokeLinecap="round" opacity={stroke3 * 0.6} />
      {/* A shape forming — Oswerld's silhouette being painted BY the canvas */}
      <path
        d={`M 78 ${60 - stroke4 * 8} Q ${72 - stroke4 * 4} ${54 - stroke4 * 6} ${68 - stroke4 * 2} ${46 - stroke4 * 8}`}
        stroke={g ? "#c9a84c" : "#e8e6e0"} strokeWidth={stroke4 * 1.8}
        fill="none" strokeLinecap="round" opacity={stroke4 * 0.5} />

      {/* Inner canvas shadow */}
      <rect x="46" y="24" width="64" height="82"
        fill="none"
        style={{ boxShadow: "inset 0 0 12px rgba(0,0,0,0.5)" }}
        opacity={frame} />

      {/* Floating brush — moving on its own above the inner canvas */}
      {brushFloat > 0 && (
        <g transform={`translate(${90 + brushFloat * 10}, ${22 - brushFloat * 8})`}
          opacity={brushFloat * 0.9}>
          {/* Handle */}
          <rect x="-2" y="-14" width="4" height="20" rx="1.5"
            fill={g ? "#8a6030" : "#7a5c3a"} />
          {/* Ferrule */}
          <rect x="-2.5" y="4" width="5" height="4" rx="0.5" fill="#999" />
          {/* Bristles */}
          <path d="M -2 8 Q 0 16 2 8"
            fill={g ? "#c9a84c" : "#e8e6e0"} opacity="0.9" />
          {/* Motion trail */}
          <path d={`M 0 -14 Q ${-brushFloat * 12} ${brushFloat * 8} ${-brushFloat * 8} ${brushFloat * 16}`}
            stroke={g ? "rgba(201,168,76,0.3)" : "rgba(138,155,176,0.3)"}
            strokeWidth="0.8" fill="none" strokeDasharray="2 4" />
          {/* Ink drip from tip */}
          {g && <ellipse cx="0" cy="17" rx="2" ry="2.5"
            fill="rgba(201,168,76,0.5)" style={{ filter:"blur(1px)" }} />}
        </g>
      )}

      {/* Aura emanating outward from the inner canvas */}
      {aura > 0 && (
        <>
          <ellipse cx="78" cy="65" rx={aura * 48} ry={aura * 52}
            fill={g ? "rgba(201,168,76,0.04)" : "rgba(107,159,212,0.03)"}
            opacity={aura * 0.8} />
          {/* Radiating lines */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <line key={i}
                x1={78 + Math.cos(rad) * 36}
                y1={65 + Math.sin(rad) * 40}
                x2={78 + Math.cos(rad) * (36 + aura * 20)}
                y2={65 + Math.sin(rad) * (40 + aura * 22)}
                stroke={g ? "#c9a84c" : "#6b9fd4"}
                strokeWidth="0.4" opacity={aura * 0.18}
              />
            );
          })}
        </>
      )}

      {/* Oswerld — small, to the side, frozen in awe */}
      {oswerld > 0 && (
        <OswerldMini x={22} y={118} size={40 * oswerld}
          facing="right" expression="surprised" isGoldenMode={g}
          opacity={oswerld * 0.85} />
      )}

      <text x="82" y="152" textAnchor="middle"
        fill={g ? "#c9a84c" : "#6b9fd4"}
        fontSize="7" fontFamily="Georgia, serif" fontStyle="italic"
        opacity={r(progress, 78, 97) * 0.6} letterSpacing="1.2">
        it moves when no one watches
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas 5 — "Memory Painting"
// A tall figure dissolves upward into paint particles.
// Oswerld watches, small, remembering the laugh and the name.
// ─────────────────────────────────────────────────────────────────────────────
export function Scene_MemoryPainting({ progress, isGoldenMode: g }: SceneProps) {
  const ground   = r(progress, 0,  22);
  const figure   = r(progress, 8,  45);
  const dissolve = r(progress, 40, 78);
  const oswerld  = r(progress, 30, 62);
  const name     = r(progress, 55, 78);
  const shower   = r(progress, 62, 88);
  const label    = r(progress, 82, 98);

  const ink = g ? "#c9a84c" : "#e8e6e0";

  // Particle positions for dissolve (relative to figure centre 88, 70)
  const particles: [number, number][] = [
    [-12,-22],[0,-30],[14,-18],[-8,-38],[18,-28],
    [-18,-32],[6,-44],[-4,-50],[20,-40],[-14,-46],
    [10,-54],[22,-16],[-20,-14],[4,-58],[-6,-12],
  ];

  return (
    <svg viewBox="0 0 164 164" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:"100%", height:"100%", position:"absolute", inset:0 }}>

      {/* Ground */}
      <line x1="0" y1="130" x2="164" y2="130"
        stroke={g ? "rgba(201,168,76,0.3)" : "#2d3f52"} strokeWidth="0.5"
        opacity={ground * 0.55} />
      {/* Floor texture */}
      {[4,8,12].map((dy,i) => (
        <line key={i} x1="20" y1={130+dy} x2="144" y2={130+dy}
          stroke={g ? "rgba(201,168,76,0.1)" : "#1e2d3d"} strokeWidth="0.25"
          opacity={ground * (0.2 - i*0.05)} />
      ))}

      {/* The dissolving figure — tall, adult, a person Oswerld remembers */}
      {figure > 0 && (
        <g opacity={figure * (1 - dissolve * 0.85)}>
          {/* Legs */}
          <line x1="84" y1="130" x2="80" y2="104"
            stroke={ink} strokeWidth={2.5 * figure} strokeLinecap="round"/>
          <line x1="92" y1="130" x2="96" y2="104"
            stroke={ink} strokeWidth={2.5 * figure} strokeLinecap="round"/>
          {/* Torso */}
          <line x1="88" y1="104" x2="88" y2="70"
            stroke={ink} strokeWidth={3 * figure} strokeLinecap="round"/>
          {/* Arms — outstretched, offering */}
          <line x1="88" y1="82" x2={88 - figure * 26} y2="76"
            stroke={ink} strokeWidth={2 * figure} strokeLinecap="round"/>
          <line x1="88" y1="82" x2={88 + figure * 26} y2="76"
            stroke={ink} strokeWidth={2 * figure} strokeLinecap="round"/>
          {/* Head */}
          <circle cx="88" cy="62" r={9 * figure}
            stroke={ink} strokeWidth={1.5 * figure} fill="none"/>
          {/* Face — simple smile, the laugh Oswerld remembers */}
          <path d="M 83 65 Q 88 70 93 65"
            stroke={ink} strokeWidth="1.2" fill="none" strokeLinecap="round"
            opacity={0.7 * figure} />
          <circle cx="85" cy="60" r="1.2" fill={ink} opacity={0.8 * figure}/>
          <circle cx="91" cy="60" r="1.2" fill={ink} opacity={0.8 * figure}/>
        </g>
      )}

      {/* Dissolve particles — figure breaking apart upward */}
      {particles.map(([dx, dy], i) => {
        const pP = Math.max(0, Math.min(1, dissolve * 1.6 - i * 0.08));
        const rise = dissolve * Math.abs(dy) * 0.9;
        const spread = dissolve * Math.abs(dx) * 0.4;
        return pP > 0 ? (
          <circle key={i}
            cx={88 + dx + (dx > 0 ? spread : -spread)}
            cy={62 + dy * 0.25 - rise}
            r={0.9 + (i % 4) * 0.4}
            fill={g ? "#c9a84c" : ink}
            opacity={pP * (1 - pP * 0.4) * 0.75}
          />
        ) : null;
      })}

      {/* Gold shower — particles ascending */}
      {shower > 0 && (
        <>
          {[[-10,-8],[2,-16],[14,-6],[-4,-20],[8,-22],[-16,-14]].map(([dx,dy], i) => (
            <line key={i}
              x1={88 + (dx ?? 0)} y1={62 + (dy ?? 0)}
              x2={88 + (dx ?? 0) + shower * (dx ?? 0) * 0.25}
              y2={62 + (dy ?? 0) - shower * 18}
              stroke={g ? "#c9a84c" : "#6b9fd4"} strokeWidth="0.7"
              opacity={shower * 0.45} strokeLinecap="round"/>
          ))}
        </>
      )}

      {/* The name "OSWERLD" floating up — the gift */}
      {name > 0 && (
        <text x="88" y={62 - name * 20} textAnchor="middle"
          fill={g ? "#c9a84c" : "#6b9fd4"}
          fontSize={7 + name * 3} fontFamily="Georgia, serif"
          fontStyle="italic" letterSpacing="3"
          opacity={name * (1 - name * 0.3) * 0.6}>
          Oswerld
        </text>
      )}

      {/* Oswerld — small, watching, remembering */}
      {oswerld > 0 && (
        <OswerldMini x={32} y={118} size={44 * oswerld}
          facing="right" expression="happy" isGoldenMode={g}
          opacity={oswerld * 0.88} />
      )}

      <text x="82" y="152" textAnchor="middle"
        fill={g ? "#c9a84c" : "#6b9fd4"}
        fontSize="7" fontFamily="Georgia, serif" fontStyle="italic"
        opacity={label * 0.6} letterSpacing="1.2">
        the name stays
      </text>
    </svg>
  );
}

// ── Master export ─────────────────────────────────────────────────────────────
export function CanvasScene({ tierIndex, progress, isGoldenMode }: {
  tierIndex: number;
  progress: number;
  isGoldenMode: boolean;
}) {
  const props = { progress, isGoldenMode };
  switch (tierIndex) {
    case 0: return <Scene_RoughSketch {...props} />;
    case 1: return <Scene_InkStudy {...props} />;
    case 2: return <Scene_WashAndShadow {...props} />;
    case 3: return <Scene_LivingCanvas {...props} />;
    case 4: return <Scene_MemoryPainting {...props} />;
    default: return <Scene_RoughSketch {...props} />;
  }
}
