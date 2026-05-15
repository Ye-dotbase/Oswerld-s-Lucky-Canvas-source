"use client";

/**
 * OswerldSVG — faithful 2D vector portrait of Oswerld the Lucky Rabbit.
 *
 * Based on the reference: classic rubber-hose cartoon style, Oswald-inspired.
 * - Jet black body with living ink texture
 * - Tall angular ears (left one flops down slightly)
 * - Big white oval eyes with black pupils + white glint dots
 * - Wide grin with white teeth showing
 * - White chest/belly patch (pie-cut)
 * - Short round arms with white 4-finger gloves
 * - Stubby legs, white on inner
 * - Small ink-drip tail
 * - Paintbrush held in right hand
 */

interface OswerldProps {
  size?: number;          // overall height in px (width scales proportionally)
  bounce?: boolean;       // playing bounce animation
  isGoldenMode?: boolean; // golden glow variant
  expression?: "idle" | "happy" | "surprised" | "painting";
}

export function OswerldSVG({
  size = 110,
  bounce = false,
  isGoldenMode = false,
  expression = "idle",
}: OswerldProps) {
  const w = size * 0.82;  // viewBox is 82×110
  const h = size;
  const glow = isGoldenMode
    ? "drop-shadow(0 0 6px rgba(201,168,76,0.8)) drop-shadow(0 0 12px rgba(201,168,76,0.4))"
    : "drop-shadow(0 3px 6px rgba(0,0,0,0.7))";

  // Eye pupils shift based on expression
  const pupilOffsetX = expression === "surprised" ? 0 : expression === "painting" ? 3 : 1;
  const pupilOffsetY = expression === "surprised" ? -2 : expression === "painting" ? 2 : 0;

  // Mouth path per expression
  const mouthPath =
    expression === "surprised"
      ? "M 36 62 Q 41 68 46 62"               // open O surprise
      : expression === "happy"
      ? "M 33 62 Q 41 70 49 62"               // big grin
      : expression === "painting"
      ? "M 35 63 Q 41 67 47 63"               // focused smile
      : "M 34 62 Q 41 68 48 62";              // default grin

  const teethVisible = expression !== "surprised";

  return (
    <svg
      viewBox="0 0 82 110"
      width={w}
      height={h}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: glow,
        transition: "filter 0.5s ease",
        transform: bounce ? "scaleY(0.93) scaleX(1.05)" : "scale(1)",
        transformOrigin: "bottom center",
        transition2: "transform 0.12s ease",
        overflow: "visible",
      } as React.CSSProperties}
    >
      {/* ── INK DRIP TAIL (behind body) ── */}
      <ellipse cx="62" cy="82" rx="5" ry="4" fill="#111" opacity="0.9" />
      <path d="M 59 82 Q 65 90 62 95 Q 60 98 62 95" stroke="#111" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="62" cy="95" rx="2.5" ry="3" fill="#111" opacity="0.8" />

      {/* ── BODY ── */}
      {/* Main torso — jet black, slightly rounded bottom */}
      <ellipse cx="41" cy="78" rx="20" ry="22" fill="#0d0d0d" />

      {/* White chest / belly patch — pie-cut shape */}
      <path
        d="M 41 58 Q 28 64 27 78 Q 28 90 41 95 Q 54 90 55 78 Q 54 64 41 58 Z"
        fill="none"
      />
      <ellipse cx="41" cy="78" rx="11" ry="14"
        fill={isGoldenMode ? "rgba(201,168,76,0.15)" : "rgba(232,230,224,0.12)"}
      />
      {/* chest highlight — gives the pie-cut white bib look */}
      <path
        d="M 34 62 Q 41 59 48 62 Q 52 70 52 78 Q 52 88 41 92 Q 30 88 30 78 Q 30 70 34 62 Z"
        fill={isGoldenMode ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.07)"}
      />

      {/* Ink drip from base of body */}
      <path d="M 36 98 Q 35 104 36 107" stroke="#0d0d0d" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
      <ellipse cx="36" cy="107" rx="2" ry="2.5" fill="#0d0d0d" opacity="0.6"/>
      <path d="M 45 97 Q 46 102 44 105" stroke="#0d0d0d" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      <ellipse cx="44" cy="105" rx="1.5" ry="2" fill="#0d0d0d" opacity="0.5"/>

      {/* ── LEFT ARM (our left = character's right, holding brush) ── */}
      {/* Arm — rubber hose style, curves down and forward */}
      <path
        d="M 58 70 Q 66 72 70 78 Q 72 82 68 85"
        stroke="#0d0d0d" strokeWidth="7" strokeLinecap="round" fill="none"
      />
      {/* White glove */}
      <circle cx="68" cy="86" r="6" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      {/* Glove fingers (4-finger cartoon style) */}
      <circle cx="63" cy="83" r="3" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      <circle cx="62" cy="89" r="3" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      <circle cx="74" cy="84" r="2.5" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      {/* Glove knuckle lines */}
      <line x1="65" y1="82" x2="71" y2="84" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6"/>
      <line x1="64" y1="87" x2="70" y2="88" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6"/>

      {/* ── PAINTBRUSH in right glove ── */}
      <g transform="rotate(-35, 68, 86)">
        {/* Handle */}
        <rect x="66" y="60" width="4" height="22" rx="1.5"
          fill={isGoldenMode ? "#8a6030" : "#7a5c3a"} />
        {/* Metal ferrule */}
        <rect x="65.5" y="79" width="5" height="4" rx="0.5" fill="#aaa" />
        {/* Bristles */}
        <path d="M 66 83 Q 68 92 70 83"
          fill={isGoldenMode ? "#c9a84c" : "#e8e6e0"} opacity="0.95" />
        {/* Tip glow */}
        {isGoldenMode && (
          <ellipse cx="68" cy="92" rx="3" ry="2"
            fill="rgba(201,168,76,0.6)"
            style={{ filter: "blur(2px)" }}
          />
        )}
        {/* Ink drip from brush tip */}
        <path d="M 68 91 Q 68 96 67 98" stroke={isGoldenMode ? "#c9a84c" : "#1a1a1a"} strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
        <ellipse cx="67" cy="98" rx="1.5" ry="2" fill={isGoldenMode ? "#c9a84c" : "#1a1a1a"} opacity="0.6"/>
      </g>

      {/* ── RIGHT ARM (character's left, at side) ── */}
      <path
        d="M 24 70 Q 16 74 14 80 Q 13 84 17 87"
        stroke="#0d0d0d" strokeWidth="7" strokeLinecap="round" fill="none"
      />
      {/* White glove */}
      <circle cx="16" cy="88" r="5.5" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      <circle cx="11" cy="86" r="2.8" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      <circle cx="11" cy="91" r="2.8" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />
      <circle cx="21" cy="92" r="2.5" fill={isGoldenMode ? "rgba(201,168,76,0.9)" : "#e8e6e0"} />

      {/* ── LEGS ── */}
      {/* Left leg */}
      <path d="M 34 96 Q 30 103 28 108" stroke="#0d0d0d" strokeWidth="8" strokeLinecap="round" fill="none" />
      <ellipse cx="27" cy="108" rx="7" ry="4" fill="#0d0d0d" />
      {/* Left shoe white inner */}
      <ellipse cx="27" cy="108" rx="4" ry="2.2" fill={isGoldenMode ? "rgba(201,168,76,0.15)" : "rgba(232,230,224,0.1)"} />

      {/* Right leg */}
      <path d="M 48 96 Q 52 103 54 108" stroke="#0d0d0d" strokeWidth="8" strokeLinecap="round" fill="none" />
      <ellipse cx="55" cy="108" rx="7" ry="4" fill="#0d0d0d" />
      <ellipse cx="55" cy="108" rx="4" ry="2.2" fill={isGoldenMode ? "rgba(201,168,76,0.15)" : "rgba(232,230,224,0.1)"} />

      {/* ── NECK ── */}
      <rect x="36" y="54" width="10" height="8" rx="4" fill="#0d0d0d" />

      {/* ── HEAD ── */}
      {/* Main head shape — slightly wide oval */}
      <ellipse cx="41" cy="40" rx="22" ry="20" fill="#0d0d0d" />

      {/* ── EARS ── */}
      {/* Left ear — tall and slightly leaning left */}
      <path
        d="M 26 24 Q 20 5 24 2 Q 28 0 30 4 Q 34 8 30 24 Z"
        fill="#0d0d0d"
      />
      {/* Left ear inner pink/dark */}
      <path
        d="M 26 22 Q 22 8 25 5 Q 27 3 28 6 Q 30 10 28 22 Z"
        fill={isGoldenMode ? "rgba(201,168,76,0.12)" : "rgba(232,230,224,0.06)"}
      />

      {/* Right ear — taller, slightly right lean, iconic Oswald ear */}
      <path
        d="M 52 22 Q 52 2 56 1 Q 61 0 62 5 Q 63 10 58 22 Z"
        fill="#0d0d0d"
      />
      {/* Right ear inner */}
      <path
        d="M 53 21 Q 54 4 57 3 Q 59 2 60 6 Q 61 10 57 21 Z"
        fill={isGoldenMode ? "rgba(201,168,76,0.12)" : "rgba(232,230,224,0.06)"}
      />

      {/* ── FACE ── */}
      {/* White face mask — the lighter muzzle area */}
      <ellipse cx="41" cy="46" rx="14" ry="12" fill={isGoldenMode ? "rgba(201,168,76,0.08)" : "rgba(255,255,255,0.05)"} />

      {/* Cheek blush circles (subtle, very light) */}
      <circle cx="29" cy="46" r="5" fill="rgba(255,255,255,0.04)" />
      <circle cx="53" cy="46" r="5" fill="rgba(255,255,255,0.04)" />

      {/* ── EYES ── */}
      {/* Left eye — large white oval */}
      <ellipse cx="33" cy="38" rx="8.5" ry="9" fill="#f0ede6" />
      {/* Left pupil */}
      <circle cx={33 + pupilOffsetX} cy={38 + pupilOffsetY} r="5" fill="#0d0d0d" />
      {/* Left pupil glint */}
      <circle cx={35 + pupilOffsetX} cy={35 + pupilOffsetY} r="1.8" fill="white" />
      <circle cx={31 + pupilOffsetX} cy={40 + pupilOffsetY} r="0.8" fill="rgba(255,255,255,0.5)" />
      {/* Left eye outline */}
      <ellipse cx="33" cy="38" rx="8.5" ry="9" stroke="#0d0d0d" strokeWidth="1" fill="none" />

      {/* Right eye — large white oval */}
      <ellipse cx="49" cy="38" rx="8.5" ry="9" fill="#f0ede6" />
      {/* Right pupil */}
      <circle cx={49 + pupilOffsetX} cy={38 + pupilOffsetY} r="5" fill="#0d0d0d" />
      {/* Right pupil glint */}
      <circle cx={51 + pupilOffsetX} cy={35 + pupilOffsetY} r="1.8" fill="white" />
      <circle cx={47 + pupilOffsetX} cy={40 + pupilOffsetY} r="0.8" fill="rgba(255,255,255,0.5)" />
      {/* Right eye outline */}
      <ellipse cx="49" cy="38" rx="8.5" ry="9" stroke="#0d0d0d" strokeWidth="1" fill="none" />

      {/* ── NOSE ── */}
      <ellipse cx="41" cy="51" rx="3" ry="2" fill="#0d0d0d" />
      <ellipse cx="40" cy="50" rx="1" ry="0.7" fill="rgba(255,255,255,0.3)" />

      {/* ── MOUTH ── */}
      {/* Mouth background — dark */}
      <path d={mouthPath} stroke="#0d0d0d" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Teeth row (if visible) */}
      {teethVisible && (
        <>
          <path d={mouthPath} stroke="none" fill="#f0ede6" opacity="0.9" />
          {/* Teeth divider lines */}
          <line x1="38" y1="62" x2="38" y2="65" stroke="#0d0d0d" strokeWidth="0.7" opacity="0.5"/>
          <line x1="41" y1="62" x2="41" y2="66" stroke="#0d0d0d" strokeWidth="0.7" opacity="0.5"/>
          <line x1="44" y1="62" x2="44" y2="65" stroke="#0d0d0d" strokeWidth="0.7" opacity="0.5"/>
        </>
      )}
      {/* Mouth outline */}
      <path d={mouthPath} stroke="#0d0d0d" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* ── WHISKER DOTS ── */}
      <circle cx="28" cy="50" r="1" fill="rgba(255,255,255,0.2)" />
      <circle cx="24" cy="52" r="0.8" fill="rgba(255,255,255,0.15)" />
      <circle cx="54" cy="50" r="1" fill="rgba(255,255,255,0.2)" />
      <circle cx="58" cy="52" r="0.8" fill="rgba(255,255,255,0.15)" />

      {/* ── LIVING INK DRIPS from head/body (subtle) ── */}
      <path d="M 22 50 Q 20 55 21 58" stroke="#0d0d0d" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <ellipse cx="21" cy="58" rx="1.5" ry="2" fill="#0d0d0d" opacity="0.4"/>
      <path d="M 60 55 Q 62 60 61 63" stroke="#0d0d0d" strokeWidth="1.8" strokeLinecap="round" opacity="0.4"/>
      <ellipse cx="61" cy="63" rx="1.3" ry="1.8" fill="#0d0d0d" opacity="0.35"/>

      {/* ── GOLDEN AURA (golden mode only) ── */}
      {isGoldenMode && (
        <>
          <ellipse cx="41" cy="55" rx="28" ry="32"
            fill="none"
            stroke="rgba(201,168,76,0.15)"
            strokeWidth="6"
            style={{ filter: "blur(4px)" }}
          />
          <ellipse cx="41" cy="40" rx="20" ry="22"
            fill="rgba(201,168,76,0.04)"
            style={{ filter: "blur(3px)" }}
          />
        </>
      )}
    </svg>
  );
}

/**
 * Smaller inline Oswerld for use inside canvas scene paintings.
 * Same design, tiny scale, simplified detail.
 */
export function OswerldMini({
  x, y, size = 28,
  facing = "right",
  expression = "idle",
  isGoldenMode = false,
  opacity = 1,
}: {
  x: number; y: number; size?: number;
  facing?: "left" | "right";
  expression?: "idle" | "happy" | "surprised" | "painting";
  isGoldenMode?: boolean;
  opacity?: number;
}) {
  const scale = size / 110;
  const flip = facing === "left" ? -1 : 1;
  const ink = isGoldenMode ? "#c9a84c" : "#e8e6e0";

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip * scale}, ${scale})`}
      style={{ transformOrigin: `${x}px ${y}px` }}
      opacity={opacity}
    >
      {/* Body */}
      <ellipse cx="0" cy="0" rx="18" ry="20" fill="#0d0d0d" />
      {/* Chest patch */}
      <ellipse cx="0" cy="0" rx="9" ry="12"
        fill={isGoldenMode ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.06)"} />

      {/* Neck */}
      <rect x="-5" y="-22" width="10" height="7" rx="4" fill="#0d0d0d" />

      {/* Head */}
      <ellipse cx="0" cy="-34" rx="18" ry="17" fill="#0d0d0d" />

      {/* Ears */}
      <path d="M -8 -46 Q -12 -60 -8 -64 Q -4 -67 -3 -62 Q -1 -55 -5 -46 Z" fill="#0d0d0d" />
      <path d="M 6 -48 Q 8 -63 12 -64 Q 16 -65 17 -60 Q 17 -53 12 -48 Z" fill="#0d0d0d" />

      {/* Eyes */}
      <ellipse cx="-7" cy="-37" rx="6" ry="6.5" fill="#f0ede6" />
      <circle cx="-6" cy="-37" r="4" fill="#0d0d0d" />
      <circle cx="-5" cy="-40" r="1.5" fill="white" />
      <ellipse cx="-7" cy="-37" rx="6" ry="6.5" stroke="#0d0d0d" strokeWidth="0.8" fill="none" />

      <ellipse cx="7" cy="-37" rx="6" ry="6.5" fill="#f0ede6" />
      <circle cx="8" cy="-37" r="4" fill="#0d0d0d" />
      <circle cx="9" cy="-40" r="1.5" fill="white" />
      <ellipse cx="7" cy="-37" rx="6" ry="6.5" stroke="#0d0d0d" strokeWidth="0.8" fill="none" />

      {/* Nose + Mouth */}
      <ellipse cx="0" cy="-28" rx="2.5" ry="1.8" fill="#0d0d0d" />
      {expression === "happy"
        ? <path d="M -7 -23 Q 0 -17 7 -23" stroke={ink} strokeWidth="1.5" fill={ink} opacity="0.9" strokeLinecap="round"/>
        : expression === "surprised"
        ? <ellipse cx="0" cy="-21" rx="4" ry="5" fill="#0d0d0d" />
        : <path d="M -6 -24 Q 0 -19 6 -24" stroke={ink} strokeWidth="1.2" fill={ink} opacity="0.8" strokeLinecap="round"/>
      }

      {/* Arms */}
      <path d="M 15 -8 Q 22 -4 24 4" stroke="#0d0d0d" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
      <circle cx="24" cy="5" r="5" fill={ink} />
      <path d="M -15 -8 Q -22 -2 -22 6" stroke="#0d0d0d" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
      <circle cx="-22" cy="7" r="4.5" fill={ink} />

      {/* Legs */}
      <path d="M -6 18 Q -10 28 -12 34" stroke="#0d0d0d" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <ellipse cx="-13" cy="35" rx="6" ry="3.5" fill="#0d0d0d" />
      <path d="M 6 18 Q 10 28 13 34" stroke="#0d0d0d" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <ellipse cx="14" cy="35" rx="6" ry="3.5" fill="#0d0d0d" />

      {/* Ink drip tail */}
      <ellipse cx="17" cy="4" rx="4" ry="3.5" fill="#111" opacity="0.8" />
      <path d="M 15 6 Q 20 13 17 18" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7"/>
    </g>
  );
}
