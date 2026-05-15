"use client";

import type { Upgrade, GameState, PaintingTier } from "@/features/game/types";

interface UpgradePanelProps {
  upgrades: Upgrade[];
  state: GameState;
  onBuyUpgrade: (id: string) => void;
  getUpgradeCost: (id: string) => number;
  paintingTiers: PaintingTier[];
  onUnlockCanvas: () => void;
}

export function UpgradePanel({
  upgrades,
  state,
  onBuyUpgrade,
  getUpgradeCost,
  paintingTiers,
  onUnlockCanvas,
}: UpgradePanelProps) {
  const nextTier = paintingTiers[state.paintingsTier + 1];
  const canAffordCanvas = nextTier && state.coins >= nextTier.unlockCost;

  return (
    <div
      className="shrink-0 border-t"
      style={{
        borderColor: "#2d3f52",
        backgroundColor: "rgba(15, 20, 25, 0.98)",
        maxHeight: "220px",
      }}
    >
      {/* Header */}
      <div
        className="px-4 pt-3 pb-1.5"
        style={{ borderBottom: "1px solid rgba(45,63,82,0.5)" }}
      >
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "#8a9bb0",
            textTransform: "uppercase",
          }}
        >
          upgrades
        </span>
      </div>

      {/* Scrollable cards */}
      <div
        className="overflow-y-auto p-3"
        style={{ maxHeight: "170px" }}
      >
        {/* Canvas upgrade card */}
        {nextTier && (
          <div className="mb-2">
            <UpgradeCard
              title={`New Canvas — ${nextTier.name}`}
              description={nextTier.description}
              icon={nextTier.icon}
              level={state.paintingsTier}
              maxLevel={paintingTiers.length - 1}
              cost={nextTier.unlockCost}
              canAfford={canAffordCanvas ?? false}
              isMaxed={!nextTier}
              onBuy={onUnlockCanvas}
              isCanvas
            />
          </div>
        )}

        <div className="space-y-2">
          {upgrades.map((upgrade) => {
            const level = state.upgrades[upgrade.id] ?? 0;
            const cost = getUpgradeCost(upgrade.id);
            const canAfford = state.coins >= cost;
            const isMaxed = level >= upgrade.maxLevel;

            return (
              <UpgradeCard
                key={upgrade.id}
                title={upgrade.title}
                description={upgrade.description}
                icon={upgrade.icon}
                level={level}
                maxLevel={upgrade.maxLevel}
                cost={cost}
                canAfford={canAfford}
                isMaxed={isMaxed}
                onBuy={() => onBuyUpgrade(upgrade.id)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface UpgradeCardProps {
  title: string;
  description: string;
  icon: string;
  level: number;
  maxLevel: number;
  cost: number;
  canAfford: boolean;
  isMaxed: boolean;
  onBuy: () => void;
  isCanvas?: boolean;
}

function formatCost(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return Math.floor(n).toString();
}

function UpgradeCard({
  title,
  description,
  icon,
  level,
  maxLevel,
  cost,
  canAfford,
  isMaxed,
  onBuy,
  isCanvas = false,
}: UpgradeCardProps) {
  return (
    <button
      onClick={onBuy}
      disabled={!canAfford || isMaxed}
      className="w-full text-left"
      style={{
        padding: "10px 12px",
        borderRadius: "6px",
        border: `1px solid ${
          isMaxed
            ? "#c9a84c33"
            : canAfford
            ? "#4a6fa5"
            : "#2d3f52"
        }`,
        backgroundColor: isMaxed
          ? "rgba(201,168,76,0.04)"
          : canAfford
          ? "rgba(74,111,165,0.08)"
          : "rgba(26,35,50,0.4)",
        transition: "all 0.2s ease",
        cursor: isMaxed ? "default" : canAfford ? "pointer" : "not-allowed",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        minHeight: "44px",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: "4px",
          backgroundColor: isMaxed
            ? "rgba(201,168,76,0.15)"
            : isCanvas
            ? "rgba(74,111,165,0.15)"
            : "rgba(45,63,82,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          color: isMaxed ? "#c9a84c" : "#8a9bb0",
          fontFamily: "Georgia, serif",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1">
          <span
            className="truncate"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "12px",
              color: isMaxed ? "#c9a84c" : canAfford ? "#e8e6e0" : "#8a9bb0",
              letterSpacing: "0.02em",
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontSize: "10px",
              color: isMaxed
                ? "#c9a84c"
                : canAfford
                ? "#6b9fd4"
                : "#8a9bb0",
              fontFamily: "Georgia, serif",
              flexShrink: 0,
            }}
          >
            {isMaxed ? "mastered" : `${formatCost(cost)} ✦`}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            style={{
              fontSize: "9px",
              color: "#8a9bb0",
              fontStyle: "italic",
              fontFamily: "Georgia, serif",
            }}
          >
            {description}
          </span>
          {!isMaxed && (
            <span
              style={{
                fontSize: "9px",
                color: "#2d3f52",
                fontFamily: "Georgia, serif",
                flexShrink: 0,
              }}
            >
              {level}/{maxLevel}
            </span>
          )}
        </div>

        {/* Level bar */}
        {!isCanvas && (
          <div
            className="mt-1.5"
            style={{
              height: 2,
              backgroundColor: "#1a2332",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(level / maxLevel) * 100}%`,
                backgroundColor: isMaxed ? "#c9a84c" : "#4a6fa5",
                borderRadius: 1,
                transition: "width 0.3s ease",
              }}
            />
          </div>
        )}
      </div>
    </button>
  );
}
