"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import type { GameEvent, FloatingNumber, PaintingTier } from "@/features/game/types";
import { CanvasScene } from "@/features/game/components/canvas-scene";
import { OswerldSVG } from "@/features/game/components/oswerld-svg";

interface CanvasAreaProps {
  onPaint: (x: number, y: number) => void;
  activeEvent: GameEvent | null;
  floatingNumbers: FloatingNumber[];
  isGoldenMode: boolean;
  brushStrokes: number;
  currentTier: PaintingTier;
  tierIndex: number;
}

interface InkDrop {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  createdAt: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  createdAt: number;
}

let particleId = 0;
let dropId = 0;

export function CanvasArea({
  onPaint,
  activeEvent,
  floatingNumbers,
  isGoldenMode,
  brushStrokes,
  currentTier,
  tierIndex,
}: CanvasAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inkDrops, setInkDrops] = useState<InkDrop[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [oswerldBounce, setOswerldBounce] = useState(false);
  const [paintingProgress, setPaintingProgress] = useState(0);
  const animFrameRef = useRef<number>(0);

  // Painting completion animation (fills canvas based on strokes)
  useEffect(() => {
    const progress = Math.min(100, (brushStrokes % 200) / 200 * 100);
    setPaintingProgress(progress);
  }, [brushStrokes]);

  // Animate particles
  useEffect(() => {
    function animate() {
      const now = Date.now();
      setParticles((prev) =>
        prev
          .filter((p) => now - p.createdAt < 2000)
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.02,
            opacity: Math.max(0, p.opacity - 0.012),
          }))
      );
      animFrameRef.current = requestAnimationFrame(animate);
    }
    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Ink drop cleanup
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setInkDrops((prev) => prev.filter((d) => now - d.createdAt < 3000));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const spawnParticles = useCallback(
    (x: number, y: number, isLucky: boolean) => {
      const count = isLucky ? 12 : 5;
      const color = isLucky
        ? "#c9a84c"
        : isGoldenMode
        ? "#c9a84c"
        : "#8a9bb0";
      const newParticles: Particle[] = Array.from({ length: count }, () => ({
        id: particleId++,
        x,
        y,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 1.5) * 2,
        size: Math.random() * 3 + 1,
        opacity: 0.9,
        color,
        createdAt: Date.now(),
      }));
      setParticles((prev) => [...prev.slice(-60), ...newParticles]);
    },
    [isGoldenMode]
  );

  const handlePaint = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clientX =
        "touches" in e
          ? e.touches[0]?.clientX ?? e.changedTouches[0]?.clientX ?? 0
          : e.clientX;
      const clientY =
        "touches" in e
          ? e.touches[0]?.clientY ?? e.changedTouches[0]?.clientY ?? 0
          : e.clientY;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Add ink drop
      setInkDrops((prev) => [
        ...prev.slice(-20),
        {
          id: dropId++,
          x,
          y,
          size: Math.random() * 16 + 8,
          opacity: isGoldenMode ? 0.8 : 0.3,
          createdAt: Date.now(),
        },
      ]);

      // Spawn particles
      spawnParticles(x, y, isGoldenMode);

      // Bounce Oswerld
      setOswerldBounce(true);
      setTimeout(() => setOswerldBounce(false), 200);

      onPaint(x, y);
    },
    [onPaint, spawnParticles, isGoldenMode]
  );

  const goldenGlow = isGoldenMode
    ? "0 0 40px rgba(201,168,76,0.3), 0 0 80px rgba(201,168,76,0.15)"
    : "none";

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex items-center justify-center cursor-crosshair select-none overflow-hidden"
      style={{
        backgroundColor: "#0f1419",
        transition: "box-shadow 1s ease",
        boxShadow: goldenGlow,
      }}
      onClick={handlePaint}
      onTouchStart={handlePaint}
    >
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 80%, rgba(26,35,50,0.4) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(26,35,50,0.3) 0%, transparent 50%)
          `,
        }}
      />

      {/* Ink drops */}
      {inkDrops.map((drop) => (
        <div
          key={drop.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: drop.x - drop.size / 2,
            top: drop.y - drop.size / 2,
            width: drop.size,
            height: drop.size,
            backgroundColor: isGoldenMode
              ? `rgba(201, 168, 76, ${drop.opacity})`
              : `rgba(232, 230, 224, ${drop.opacity})`,
            filter: "blur(1px)",
            transform: `scale(${1 + (Date.now() - drop.createdAt) / 3000})`,
            transition: "transform 3s ease-out, opacity 3s ease-out",
            opacity: Math.max(0, drop.opacity - (Date.now() - drop.createdAt) / 3000),
          }}
        />
      ))}

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x - p.size / 2,
            top: p.y - p.size / 2,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            filter: "blur(0.5px)",
          }}
        />
      ))}

      {/* Center content: canvas + Oswerld */}
      <div className="flex flex-col items-center gap-4 pointer-events-none z-10">

        {/* ── Stretched Artist Canvas ── */}
        <div className="relative" style={{ width: 192, height: 200 }}>

          {/* Drop shadow beneath entire canvas */}
          <div
            className="absolute"
            style={{
              inset: 0,
              borderRadius: 2,
              boxShadow: isGoldenMode
                ? "0 12px 48px rgba(201,168,76,0.25), 0 4px 16px rgba(0,0,0,0.6)"
                : "0 12px 48px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.5)",
              transition: "box-shadow 0.8s ease",
            }}
          />

          {/* ── Wooden stretcher frame (outer) ── */}
          {/* Left bar */}
          <div className="absolute" style={{
            left: 0, top: 0, width: 14, height: "100%",
            background: "linear-gradient(90deg, #3d2b1a 0%, #5c4122 40%, #4a3018 70%, #3d2b1a 100%)",
            borderRadius: "2px 0 0 2px",
          }}>
            {/* wood grain lines */}
            <div style={{ position:"absolute", inset:0, opacity:0.25,
              backgroundImage:"repeating-linear-gradient(180deg, transparent, transparent 6px, rgba(0,0,0,0.4) 6px, rgba(0,0,0,0.4) 7px)"
            }}/>
          </div>
          {/* Right bar */}
          <div className="absolute" style={{
            right: 0, top: 0, width: 14, height: "100%",
            background: "linear-gradient(270deg, #3d2b1a 0%, #5c4122 40%, #4a3018 70%, #3d2b1a 100%)",
            borderRadius: "0 2px 2px 0",
          }}>
            <div style={{ position:"absolute", inset:0, opacity:0.25,
              backgroundImage:"repeating-linear-gradient(180deg, transparent, transparent 6px, rgba(0,0,0,0.4) 6px, rgba(0,0,0,0.4) 7px)"
            }}/>
          </div>
          {/* Top bar */}
          <div className="absolute" style={{
            top: 0, left: 0, right: 0, height: 14,
            background: "linear-gradient(180deg, #3d2b1a 0%, #5c4122 40%, #4a3018 70%, #3d2b1a 100%)",
            borderRadius: "2px 2px 0 0",
          }}>
            <div style={{ position:"absolute", inset:0, opacity:0.25,
              backgroundImage:"repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0,0,0,0.4) 8px, rgba(0,0,0,0.4) 9px)"
            }}/>
          </div>
          {/* Bottom bar */}
          <div className="absolute" style={{
            bottom: 0, left: 0, right: 0, height: 14,
            background: "linear-gradient(0deg, #3d2b1a 0%, #5c4122 40%, #4a3018 70%, #3d2b1a 100%)",
            borderRadius: "0 0 2px 2px",
          }}>
            <div style={{ position:"absolute", inset:0, opacity:0.25,
              backgroundImage:"repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0,0,0,0.4) 8px, rgba(0,0,0,0.4) 9px)"
            }}/>
          </div>

          {/* ── Corner joints ── */}
          {[
            {top:0, left:0, borderRadius:"2px 0 0 0"},
            {top:0, right:0, borderRadius:"0 2px 0 0"},
            {bottom:0, left:0, borderRadius:"0 0 0 2px"},
            {bottom:0, right:0, borderRadius:"0 0 2px 0"},
          ].map((style, i) => (
            <div key={i} className="absolute" style={{
              width:14, height:14,
              background:"#2e1f0e",
              zIndex:2,
              ...style,
            }}/>
          ))}

          {/* ── Canvas painting surface ── */}
          <div
            className="absolute"
            style={{
              left: 14, top: 14, right: 14, bottom: 14,
              overflow: "hidden",
              // Linen / canvas weave texture
              backgroundColor: isGoldenMode ? "#1a1508" : "#0e1520",
              backgroundImage: isGoldenMode
                ? `
                    repeating-linear-gradient(0deg,   transparent, transparent 2px, rgba(201,168,76,0.04) 2px, rgba(201,168,76,0.04) 3px),
                    repeating-linear-gradient(90deg,  transparent, transparent 2px, rgba(201,168,76,0.04) 2px, rgba(201,168,76,0.04) 3px),
                    repeating-linear-gradient(45deg,  rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 6px),
                    repeating-linear-gradient(-45deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 6px)
                  `
                : `
                    repeating-linear-gradient(0deg,   transparent, transparent 2px, rgba(255,255,255,0.022) 2px, rgba(255,255,255,0.022) 3px),
                    repeating-linear-gradient(90deg,  transparent, transparent 2px, rgba(255,255,255,0.022) 2px, rgba(255,255,255,0.022) 3px),
                    repeating-linear-gradient(45deg,  rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 6px),
                    repeating-linear-gradient(-45deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 6px)
                  `,
              transition: "all 0.8s ease",
            }}
          >
            {/* Canvas fill progress (paint building up) */}
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                height: `${paintingProgress}%`,
                background: isGoldenMode
                  ? "linear-gradient(to top, rgba(201,168,76,0.18), rgba(201,168,76,0.06))"
                  : "linear-gradient(to top, rgba(74,111,165,0.14), rgba(74,111,165,0.04))",
                transition: "height 0.4s ease",
              }}
            />

            {/* Inner shadow — canvas edges are slightly darker */}
            <div className="absolute inset-0 pointer-events-none" style={{
              boxShadow: "inset 0 0 14px rgba(0,0,0,0.55)",
            }}/>

            {/* ── Story Scene — reveals as paint fills ── */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                // Scene visibility is gated to fill progress — barely there at 0%, fully visible at 100%
                opacity: 0.2 + (paintingProgress / 100) * 0.75,
                transition: "opacity 0.6s ease",
                mixBlendMode: "screen",
              }}
            >
              <CanvasScene
                tierIndex={tierIndex}
                progress={paintingProgress}
                isGoldenMode={isGoldenMode}
              />
            </div>

            {/* Tier icon — very faint watermark (fades out as scene reveals) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span
                style={{
                  fontSize: 52,
                  opacity: isGoldenMode
                    ? Math.max(0, 0.1 - paintingProgress * 0.001)
                    : Math.max(0, 0.07 - paintingProgress * 0.0007),
                  color: isGoldenMode ? "#c9a84c" : "#e8e6e0",
                  fontFamily: "Georgia, serif",
                  transition: "all 0.8s ease",
                  userSelect: "none",
                }}
              >
                {currentTier.icon}
              </span>
            </div>

            {/* Subtle golden glow pulse when golden mode */}
            {isGoldenMode && (
              <div className="absolute inset-0 pointer-events-none" style={{
                background: "radial-gradient(ellipse at center, rgba(201,168,76,0.1) 0%, transparent 70%)",
                animation: "canvasPulse 2.5s ease-in-out infinite",
              }}/>
            )}

            {/* Canvas name — bottom of painting surface */}
            <div
              className="absolute bottom-2 left-0 right-0 text-center"
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "8px",
                letterSpacing: "0.22em",
                color: isGoldenMode ? "#c9a84c" : "#8a9bb0",
                textTransform: "uppercase",
                opacity: 0.5,
              }}
            >
              {currentTier.name}
            </div>
          </div>

          {/* ── Canvas edge wrap (painted sides visible around frame) ── */}
          {/* Simulates paint wrapping around the stretcher */}
          <div className="absolute" style={{
            left:13, top:13, right:13, bottom:13,
            border: `1px solid ${isGoldenMode ? "rgba(201,168,76,0.2)" : "rgba(255,255,255,0.04)"}`,
            pointerEvents:"none",
            zIndex:3,
            transition: "border-color 0.8s ease",
          }}/>
        </div>

        {/* Oswerld the Lucky Rabbit — SVG portrait */}
        <div
          className="flex flex-col items-center"
          style={{
            transition: "transform 0.12s ease",
            transform: oswerldBounce
              ? "scale(1.08) translateY(-5px)"
              : "scale(1) translateY(0)",
          }}
        >
          <OswerldSVG
            size={108}
            bounce={oswerldBounce}
            isGoldenMode={isGoldenMode}
            expression={oswerldBounce ? "painting" : isGoldenMode ? "happy" : "idle"}
          />
        </div>

        {/* Tap hint */}
        <p
          className="text-center"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "11px",
            color: "#8a9bb0",
            letterSpacing: "0.08em",
            opacity: 0.65,
            fontStyle: "italic",
            marginTop: -4,
          }}
        >
          tap to paint
        </p>
      </div>

      {/* Floating numbers */}
      {floatingNumbers.map((fn) => (
        <div
          key={fn.id}
          className="absolute pointer-events-none font-serif"
          style={{
            left: fn.x,
            top: fn.y,
            color: fn.color === "gold" ? "#c9a84c" : fn.color === "blue" ? "#6b9fd4" : "#e8e6e0",
            fontSize: fn.value > 5 ? "16px" : "12px",
            fontFamily: "Georgia, serif",
            fontWeight: 600,
            animation: "floatUp 1.5s ease-out forwards",
            transform: "translateX(-50%)",
            pointerEvents: "none",
            textShadow:
              fn.color === "gold"
                ? "0 0 8px rgba(201,168,76,0.8)"
                : "0 1px 4px rgba(0,0,0,0.8)",
          }}
        >
          +{fn.value < 10 ? fn.value.toFixed(1) : Math.floor(fn.value)}
        </div>
      ))}

      {/* Golden event overlay */}
      {isGoldenMode && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.06) 0%, transparent 70%)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      )}

      {/* animations are in globals.css */}
    </div>
  );
}
