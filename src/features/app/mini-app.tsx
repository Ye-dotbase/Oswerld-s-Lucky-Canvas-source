"use client";

import { useGameEngine } from "@/features/game/use-game-engine";
import { TopBar } from "@/features/game/components/top-bar";
import { CanvasArea } from "@/features/game/components/canvas-area";
import { UpgradePanel } from "@/features/game/components/upgrade-panel";
import { EventPopup } from "@/features/game/components/event-popup";
import { MemoryOverlay } from "@/features/game/components/memory-overlay";
import { ShareButton } from "@/neynar-farcaster-sdk/mini";
import { MEMORY_FRAGMENTS, PAINTING_TIERS } from "@/features/game/game-data";

export function MiniApp() {
  const {
    state,
    floatingNumbers,
    activeMemory,
    isGoldenMode,
    paintStroke,
    buyUpgrade,
    dismissMemory,
    unlockNextCanvas,
    getUpgradeCost,
    upgrades,
    paintingTiers,
  } = useGameEngine();

  const currentTier = PAINTING_TIERS[state.paintingsTier] ?? PAINTING_TIERS[0];
  const activeMemoryFragment = activeMemory
    ? MEMORY_FRAGMENTS.find((m) => m.id === activeMemory) ?? null
    : null;

  function formatCoins(n: number): string {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return Math.floor(n).toString();
  }

  return (
    <div
      className="h-dvh flex flex-col overflow-hidden relative"
      style={{ backgroundColor: "#0f1419" }}
    >
      {/* Top stats bar */}
      <TopBar state={state} currentTier={currentTier} />

      {/* Main canvas area — fills remaining space */}
      <div className="relative flex-1 overflow-hidden">
        <CanvasArea
          onPaint={paintStroke}
          activeEvent={state.activeEvent}
          floatingNumbers={floatingNumbers}
          isGoldenMode={isGoldenMode}
          brushStrokes={state.brushStrokes}
          currentTier={currentTier}
          tierIndex={state.paintingsTier}
        />

        {/* Event popup (overlay within canvas) */}
        {state.activeEvent && (
          <EventPopup
            event={state.activeEvent}
            endTime={state.eventEndTime}
          />
        )}

        {/* Memory fragment overlay */}
        {activeMemoryFragment && (
          <MemoryOverlay
            memory={activeMemoryFragment}
            onDismiss={dismissMemory}
          />
        )}

        {/* Share button — bottom right of canvas */}
        <div
          className="absolute bottom-4 right-4 z-20"
          style={{ pointerEvents: "auto" }}
        >
          <ShareButton
            text={`I'm painting with ${formatCoins(state.totalCoinsEarned)} strokes of luck — come play Oswerld's Lucky Canvas`}
            queryParams={{
              coins: Math.floor(state.totalCoinsEarned).toString(),
              luck: Math.round(state.luck).toString(),
              canvas: currentTier.name,
            }}
            className="text-xs font-serif"
            variant="outline"
            size="sm"
          >
            share canvas
          </ShareButton>
        </div>
      </div>

      {/* Upgrade panel — fixed at bottom */}
      <UpgradePanel
        upgrades={upgrades}
        state={state}
        onBuyUpgrade={buyUpgrade}
        getUpgradeCost={getUpgradeCost}
        paintingTiers={paintingTiers}
        onUnlockCanvas={unlockNextCanvas}
      />
    </div>
  );
}
