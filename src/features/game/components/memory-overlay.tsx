"use client";

import { useEffect, useState } from "react";
import type { MemoryFragment } from "@/features/game/types";

interface MemoryOverlayProps {
  memory: MemoryFragment;
  onDismiss: () => void;
}

export function MemoryOverlay({ memory, onDismiss }: MemoryOverlayProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  function handleDismiss() {
    setExiting(true);
    setTimeout(onDismiss, 500);
  }

  const accentColor =
    memory.color === "gold"
      ? "#c9a84c"
      : memory.color === "red"
      ? "#8b3a3a"
      : "#6b9fd4";

  const shadowColor =
    memory.color === "gold"
      ? "rgba(201,168,76,0.2)"
      : memory.color === "red"
      ? "rgba(139,58,58,0.2)"
      : "rgba(107,159,212,0.2)";

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center p-6"
      onClick={handleDismiss}
      style={{
        backgroundColor: exiting
          ? "rgba(0,0,0,0)"
          : visible
          ? "rgba(0,0,0,0.75)"
          : "rgba(0,0,0,0)",
        transition: "background-color 0.5s ease",
        backdropFilter: visible && !exiting ? "blur(4px)" : "blur(0px)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          maxWidth: 300,
          transform: exiting
            ? "scale(0.95) translateY(-8px)"
            : visible
            ? "scale(1) translateY(0)"
            : "scale(0.9) translateY(16px)",
          opacity: exiting ? 0 : visible ? 1 : 0,
          transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Memory card */}
        <div
          style={{
            backgroundColor: "rgba(15,20,25,0.98)",
            border: `1px solid ${accentColor}`,
            borderRadius: "4px",
            padding: "24px",
            position: "relative",
            boxShadow: `0 0 60px ${shadowColor}, 0 8px 40px rgba(0,0,0,0.8)`,
          }}
        >
          {/* Torn paper edge top */}
          <div
            style={{
              position: "absolute",
              top: -1,
              left: "10%",
              right: "10%",
              height: 1,
              background: `linear-gradient(90deg, transparent, ${accentColor}33, ${accentColor}66, ${accentColor}33, transparent)`,
            }}
          />

          {/* Memory label */}
          <div
            className="text-center mb-4"
            style={{
              fontSize: "8px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: accentColor,
              fontFamily: "Georgia, serif",
              opacity: 0.8,
            }}
          >
            memory fragment
          </div>

          {/* Divider */}
          <div
            style={{
              height: 1,
              backgroundColor: `${accentColor}22`,
              marginBottom: "16px",
            }}
          />

          {/* Title */}
          <div
            className="text-center mb-4"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "18px",
              color: "#e8e6e0",
              letterSpacing: "0.04em",
              lineHeight: 1.3,
            }}
          >
            {memory.title}
          </div>

          {/* Text */}
          <div
            className="text-center"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "13px",
              color: "#8a9bb0",
              fontStyle: "italic",
              lineHeight: 1.7,
              letterSpacing: "0.02em",
            }}
          >
            {memory.text}
          </div>

          {/* Divider */}
          <div
            style={{
              height: 1,
              backgroundColor: `${accentColor}22`,
              marginTop: "16px",
              marginBottom: "12px",
            }}
          />

          {/* Dismiss hint */}
          <div
            className="text-center"
            style={{
              fontSize: "9px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#2d3f52",
              fontFamily: "Georgia, serif",
            }}
          >
            tap to continue
          </div>

          {/* Torn paper edge bottom */}
          <div
            style={{
              position: "absolute",
              bottom: -1,
              left: "10%",
              right: "10%",
              height: 1,
              background: `linear-gradient(90deg, transparent, ${accentColor}33, ${accentColor}66, ${accentColor}33, transparent)`,
            }}
          />
        </div>

        {/* Floating ink marks */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: -8,
            right: -8,
            width: 20,
            height: 20,
            borderRadius: "50%",
            backgroundColor: `${accentColor}15`,
            filter: "blur(4px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: -6,
            left: -10,
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: `${accentColor}10`,
            filter: "blur(3px)",
          }}
        />
      </div>
    </div>
  );
}
