"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { GameState, GameEvent, FloatingNumber } from "./types";
import {
  UPGRADES,
  MEMORY_FRAGMENTS,
  PAINTING_TIERS,
  INITIAL_GAME_STATE,
} from "./game-data";

const SAVE_KEY = "oswerld_game_state";
const TICK_RATE = 200; // ms between ticks

function loadState(): GameState {
  if (typeof window === "undefined") return { ...INITIAL_GAME_STATE };
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return { ...INITIAL_GAME_STATE };
    const parsed = JSON.parse(saved) as GameState;
    // Apply offline income (max 4 hours)
    const now = Date.now();
    const elapsed = Math.min((now - parsed.lastTick) / 1000, 14400);
    const offlineCoins = elapsed * parsed.passiveIncome;
    return {
      ...parsed,
      coins: parsed.coins + offlineCoins,
      totalCoinsEarned: parsed.totalCoinsEarned + offlineCoins,
      lastTick: now,
      activeEvent: null,
      eventEndTime: null,
    };
  } catch {
    return { ...INITIAL_GAME_STATE };
  }
}

function saveState(state: GameState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function computePassiveIncome(state: GameState): number {
  const tier = PAINTING_TIERS[state.paintingsTier] ?? PAINTING_TIERS[0];
  const baseIncome = tier?.baseIncome ?? 0.5;

  const inkFlowLevel = state.upgrades["ink_flow"] ?? 0;
  const inspirationLevel = state.upgrades["inspiration"] ?? 0;
  const inkFlowUpgrade = UPGRADES.find((u) => u.id === "ink_flow");
  const inspirationUpgrade = UPGRADES.find((u) => u.id === "inspiration");

  const inkMult = inkFlowUpgrade?.effect(inkFlowLevel) ?? 1;
  const inspireMult = inspirationUpgrade?.effect(inspirationLevel) ?? 1;

  return baseIncome * inkMult * inspireMult;
}

function computeStrokeValue(state: GameState): number {
  const paintValueLevel = state.upgrades["paint_value"] ?? 0;
  const canvasQualityLevel = state.upgrades["canvas_quality"] ?? 0;
  const paintUpgrade = UPGRADES.find((u) => u.id === "paint_value");
  const canvasUpgrade = UPGRADES.find((u) => u.id === "canvas_quality");

  const paintMult = paintUpgrade?.effect(paintValueLevel) ?? 1;
  const canvasMult = canvasUpgrade?.effect(canvasQualityLevel) ?? 1;

  const luckyBonus = Math.random() * 100 < state.luck ? 3 : 1;
  return 1 * paintMult * canvasMult * luckyBonus;
}

function computeLuck(state: GameState): number {
  const luckLevel = state.upgrades["luck_charm"] ?? 0;
  const luckUpgrade = UPGRADES.find((u) => u.id === "luck_charm");
  const luckBonus = luckUpgrade?.effect(luckLevel) ?? 0;
  return Math.min(95, 5 + luckBonus);
}

function getUpgradeCost(upgradeId: string, currentLevel: number): number {
  const upgrade = UPGRADES.find((u) => u.id === upgradeId);
  if (!upgrade) return Infinity;
  return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
}

function triggerRandomEvent(state: GameState): GameEvent | null {
  const eventFreqLevel = state.upgrades["event_frequency"] ?? 0;
  const eventUpgrade = UPGRADES.find((u) => u.id === "event_frequency");
  const freqMult = eventUpgrade?.effect(eventFreqLevel) ?? 1;

  const baseChance = 0.001 * freqMult; // per tick at 200ms = ~5 per second
  if (Math.random() > baseChance) return null;

  const luckBonus = state.luck / 100;
  const roll = Math.random();

  if (roll < 0.03 + luckBonus * 0.02) {
    return {
      id: `evt_${Date.now()}`,
      type: "golden_brush",
      title: "Golden Brush",
      description: "Fortune touches the canvas — everything turns gold.",
      duration: 8000,
      reward: 10,
      rarity: "legendary",
    };
  } else if (roll < 0.15 + luckBonus * 0.05) {
    return {
      id: `evt_${Date.now()}`,
      type: "lucky_stroke",
      title: "Lucky Stroke",
      description: "A fortuitous brushstroke — coins multiply briefly.",
      duration: 5000,
      reward: 3,
      rarity: "rare",
    };
  } else if (roll < 0.3) {
    return {
      id: `evt_${Date.now()}`,
      type: "inspiration_burst",
      title: "Burst of Inspiration",
      description: "Oswerld feels something. Paint flows freely.",
      duration: 6000,
      reward: 2,
      rarity: "common",
    };
  }
  return null;
}

export function useGameEngine() {
  // Always start with INITIAL_GAME_STATE on the server to avoid hydration mismatches.
  // Load persisted state from localStorage in an effect after first mount.
  const [state, setState] = useState<GameState>({ ...INITIAL_GAME_STATE });
  const [floatingNumbers, setFloatingNumbers] = useState<FloatingNumber[]>([]);
  const [activeMemory, setActiveMemory] = useState<string | null>(null);
  const [isGoldenMode, setIsGoldenMode] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Hydrate from localStorage after mount (client-only)
  useEffect(() => {
    const saved = loadState();
    setState(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Main idle tick
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const now = Date.now();
        const elapsed = (now - prev.lastTick) / 1000;
        const income = prev.passiveIncome * elapsed;

        const newCoins = prev.coins + income;
        const newTotal = prev.totalCoinsEarned + income;

        // Check for active event ending
        let activeEvent = prev.activeEvent;
        if (activeEvent && prev.eventEndTime && now > prev.eventEndTime) {
          activeEvent = null;
          setIsGoldenMode(false);
        }

        // Maybe trigger new event
        if (!activeEvent) {
          const newEvent = triggerRandomEvent(prev);
          if (newEvent) {
            activeEvent = newEvent;
            if (newEvent.type === "golden_brush") setIsGoldenMode(true);
          }
        }

        // Check memory fragments
        const newlyDiscovered = MEMORY_FRAGMENTS.filter(
          (m) =>
            !prev.discoveredMemories.includes(m.id) &&
            newTotal >= m.unlockAt
        );

        let discoveredMemories = prev.discoveredMemories;
        if (newlyDiscovered.length > 0) {
          discoveredMemories = [
            ...prev.discoveredMemories,
            ...newlyDiscovered.map((m) => m.id),
          ];
          // Show the first new memory
          setActiveMemory(newlyDiscovered[0]?.id ?? null);
        }

        const newState: GameState = {
          ...prev,
          coins: newCoins,
          totalCoinsEarned: newTotal,
          activeEvent,
          eventEndTime:
            activeEvent && activeEvent !== prev.activeEvent
              ? now + activeEvent.duration
              : prev.eventEndTime,
          discoveredMemories,
          lastTick: now,
        };

        return newState;
      });
    }, TICK_RATE);

    return () => clearInterval(interval);
  }, []);

  // Auto-save every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      saveState(stateRef.current);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Clean up floating numbers
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setFloatingNumbers((prev) =>
        prev.filter((n) => now - n.createdAt < 1500)
      );
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const paintStroke = useCallback(
    (x: number, y: number) => {
      setState((prev) => {
        const strokeValue = computeStrokeValue(prev);
        const brushSpeedLevel = prev.upgrades["brush_speed"] ?? 0;
        const brushUpgrade = UPGRADES.find((u) => u.id === "brush_speed");
        const speedMult = brushUpgrade?.effect(brushSpeedLevel) ?? 1;
        const finalValue = strokeValue * speedMult;

        const eventMult = prev.activeEvent ? prev.activeEvent.reward : 1;
        const coinGain = finalValue * eventMult;

        const newCoins = prev.coins + coinGain;
        const newTotal = prev.totalCoinsEarned + coinGain;
        const newIncome = computePassiveIncome(prev);
        const newLuck = computeLuck(prev);

        // Add floating number
        const isLucky = coinGain > 3;
        setFloatingNumbers((nums) => [
          ...nums.slice(-10),
          {
            id: `float_${Date.now()}_${Math.random()}`,
            value: coinGain,
            x,
            y,
            color: isLucky ? "gold" : "white",
            createdAt: Date.now(),
          },
        ]);

        return {
          ...prev,
          coins: newCoins,
          totalCoinsEarned: newTotal,
          brushStrokes: prev.brushStrokes + 1,
          passiveIncome: newIncome,
          luck: newLuck,
        };
      });
    },
    []
  );

  const buyUpgrade = useCallback((upgradeId: string) => {
    setState((prev) => {
      const currentLevel = prev.upgrades[upgradeId] ?? 0;
      const upgrade = UPGRADES.find((u) => u.id === upgradeId);
      if (!upgrade || currentLevel >= upgrade.maxLevel) return prev;

      const cost = getUpgradeCost(upgradeId, currentLevel);
      if (prev.coins < cost) return prev;

      const newUpgrades = { ...prev.upgrades, [upgradeId]: currentLevel + 1 };
      const newState = {
        ...prev,
        coins: prev.coins - cost,
        upgrades: newUpgrades,
      };

      // Recompute derived stats
      const newIncome = computePassiveIncome(newState);
      const newLuck = computeLuck(newState);

      return {
        ...newState,
        passiveIncome: newIncome,
        luck: newLuck,
      };
    });
  }, []);

  const dismissMemory = useCallback(() => {
    setActiveMemory(null);
  }, []);

  const unlockNextCanvas = useCallback(() => {
    setState((prev) => {
      const nextTier = PAINTING_TIERS[prev.paintingsTier + 1];
      if (!nextTier) return prev;
      if (prev.coins < nextTier.unlockCost) return prev;
      const newState = {
        ...prev,
        coins: prev.coins - nextTier.unlockCost,
        paintingsTier: prev.paintingsTier + 1,
      };
      return {
        ...newState,
        passiveIncome: computePassiveIncome(newState),
      };
    });
  }, []);

  const getUpgradeCostFn = useCallback((upgradeId: string) => {
    const level = stateRef.current.upgrades[upgradeId] ?? 0;
    return getUpgradeCost(upgradeId, level);
  }, []);

  return {
    state,
    floatingNumbers,
    activeMemory,
    isGoldenMode,
    paintStroke,
    buyUpgrade,
    dismissMemory,
    unlockNextCanvas,
    getUpgradeCost: getUpgradeCostFn,
    upgrades: UPGRADES,
    memoryFragments: MEMORY_FRAGMENTS,
    paintingTiers: PAINTING_TIERS,
  };
}
