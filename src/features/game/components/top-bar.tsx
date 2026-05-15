"use client";

import type { GameState } from "@/features/game/types";
import type { PaintingTier } from "@/features/game/types";

interface TopBarProps {
  state: GameState;
  currentTier: PaintingTier;
}

function formatCoins(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return Math.floor(n).toString();
}

function formatIncome(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k/s`;
  return `${n.toFixed(1)}/s`;
}

export function TopBar({ state, currentTier }: TopBarProps) {
  return (
    <header
      className="shrink-0 px-4 py-3 border-b"
      style={{
        backgroundColor: "rgba(15, 20, 25, 0.95)",
        borderColor: "#2d3f52",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="flex items-center justify-between">
        {/* Coins */}
        <div className="flex flex-col">
          <span
            className="text-xs uppercase tracking-widest"
            style={{ color: "#8a9bb0", fontSize: "9px", letterSpacing: "0.15em" }}
          >
            coins
          </span>
          <span
            className="font-serif text-lg leading-tight"
            style={{ color: "#c9a84c", fontFamily: "Georgia, serif", fontWeight: 600 }}
            suppressHydrationWarning
          >
            {formatCoins(state.coins)}
          </span>
        </div>

        {/* Canvas name (center) */}
        <div className="flex flex-col items-center">
          <span
            className="text-xs uppercase tracking-widest"
            style={{ color: "#8a9bb0", fontSize: "9px", letterSpacing: "0.15em" }}
          >
            canvas
          </span>
          <span
            className="font-serif text-sm leading-tight"
            style={{
              color: "#e8e6e0",
              fontFamily: "Georgia, serif",
              letterSpacing: "0.03em",
            }}
          >
            {currentTier.name}
          </span>
        </div>

        {/* Right side: luck + income */}
        <div className="flex flex-col items-end gap-0.5">
          <div className="flex items-center gap-1.5">
            <span
              className="text-xs uppercase tracking-widest"
              style={{ color: "#8a9bb0", fontSize: "9px", letterSpacing: "0.15em" }}
            >
              luck
            </span>
            <span
              className="font-serif text-sm"
              style={{
                color: state.luck > 40 ? "#c9a84c" : "#e8e6e0",
                fontFamily: "Georgia, serif",
              }}
              suppressHydrationWarning
            >
              {Math.round(state.luck)}%
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="text-xs uppercase tracking-widest"
              style={{ color: "#8a9bb0", fontSize: "9px", letterSpacing: "0.15em" }}
            >
              idle
            </span>
            <span
              className="font-serif text-xs"
              style={{ color: "#6b9fd4", fontFamily: "Georgia, serif" }}
              suppressHydrationWarning
            >
              {formatIncome(state.passiveIncome)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
