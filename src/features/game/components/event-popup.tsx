"use client";

import { useEffect, useState } from "react";
import type { GameEvent } from "@/features/game/types";

interface EventPopupProps {
  event: GameEvent;
  endTime: number | null;
}

export function EventPopup({ event, endTime }: EventPopupProps) {
  const [progress, setProgress] = useState(100);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [event.id]);

  useEffect(() => {
    if (!endTime) return;
    const interval = setInterval(() => {
      const remaining = endTime - Date.now();
      if (remaining <= 0) {
        setProgress(0);
        clearInterval(interval);
        return;
      }
      setProgress((remaining / event.duration) * 100);
    }, 100);
    return () => clearInterval(interval);
  }, [endTime, event.duration]);

  const isGolden = event.type === "golden_brush";
  const isMemory = event.type === "memory_fragment" || event.type === "forgotten_whisper";

  const accentColor = isGolden
    ? "#c9a84c"
    : isMemory
    ? "#6b9fd4"
    : "#4a6fa5";

  return (
    <div
      className="absolute top-16 left-4 right-4 z-30 pointer-events-none"
      style={{
        transform: visible ? "translateY(0)" : "translateY(-12px)",
        opacity: visible ? 1 : 0,
        transition: "all 0.4s ease",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15,20,25,0.95)",
          border: `1px solid ${accentColor}`,
          borderRadius: "8px",
          padding: "12px 14px",
          boxShadow: isGolden
            ? `0 0 30px rgba(201,168,76,0.25), 0 4px 20px rgba(0,0,0,0.6)`
            : `0 4px 20px rgba(0,0,0,0.6)`,
        }}
      >
        {/* Rarity badge */}
        <div className="flex items-center justify-between mb-1.5">
          <span
            style={{
              fontSize: "8px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: accentColor,
              fontFamily: "Georgia, serif",
            }}
          >
            {event.rarity}
          </span>
          <span
            style={{
              fontSize: "8px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#8a9bb0",
              fontFamily: "Georgia, serif",
            }}
          >
            ×{event.reward} coins
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "15px",
            color: isGolden ? "#c9a84c" : "#e8e6e0",
            letterSpacing: "0.03em",
            marginBottom: "3px",
            textShadow: isGolden ? "0 0 12px rgba(201,168,76,0.5)" : "none",
          }}
        >
          {event.title}
        </div>

        {/* Description */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "10px",
            color: "#8a9bb0",
            fontStyle: "italic",
            marginBottom: "10px",
            lineHeight: 1.5,
          }}
        >
          {event.description}
        </div>

        {/* Progress bar */}
        <div
          style={{
            height: 2,
            backgroundColor: "rgba(45,63,82,0.5)",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: accentColor,
              borderRadius: 1,
              transition: "width 0.1s linear",
              boxShadow: isGolden ? `0 0 6px ${accentColor}` : "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}
