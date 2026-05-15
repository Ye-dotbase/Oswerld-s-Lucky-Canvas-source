export type UpgradeCategory =
  | "brush"
  | "paint"
  | "luck"
  | "events"
  | "inspiration";

export interface Upgrade {
  id: string;
  category: UpgradeCategory;
  title: string;
  description: string;
  icon: string;
  level: number;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  effect: (level: number) => number; // returns multiplier or flat bonus
}

export type EventType =
  | "golden_brush"
  | "memory_fragment"
  | "lucky_stroke"
  | "paint_overflow"
  | "inspiration_burst"
  | "forgotten_whisper";

export interface GameEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  duration: number; // ms
  reward: number; // coins multiplier
  rarity: "common" | "rare" | "legendary";
}

export interface MemoryFragment {
  id: string;
  title: string;
  text: string;
  unlockAt: number; // total coins earned threshold
  color: "blue" | "red" | "gold";
  discovered: boolean;
}

export interface PaintingTier {
  id: string;
  name: string;
  description: string;
  unlockCost: number;
  baseIncome: number; // coins per second
  icon: string;
}

export interface GameState {
  coins: number;
  totalCoinsEarned: number;
  luck: number; // 0-100
  passiveIncome: number; // per second
  brushStrokes: number;
  currentCanvasIndex: number;
  upgrades: Record<string, number>; // upgradeId -> level
  discoveredMemories: string[]; // memory fragment IDs
  activeEvent: GameEvent | null;
  eventEndTime: number | null;
  lastSaved: number;
  lastTick: number;
  paintingsTier: number; // which canvas tier
}

export interface FloatingNumber {
  id: string;
  value: number;
  x: number;
  y: number;
  color: "gold" | "white" | "blue";
  createdAt: number;
}
