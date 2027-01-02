import type { Game } from "@/lib/games";

export type RecentScore = {
  player: string;
  gameId: Game["id"];
  score: number;
  ago: string;
  color: Game["color"];
};

export type TopPlayer = { player: string; score: number };

export const RECENT_SCORES: RecentScore[] = [
  { player: "NEONFOX", gameId: "caida", score: 184220, ago: "hace 2 min", color: "magenta" },
  { player: "PX_KAI", gameId: "gloton", score: 96400, ago: "hace 5 min", color: "yellow" },
  { player: "Z3R0COOL", gameId: "invasores", score: 54190, ago: "hace 8 min", color: "green" },
  { player: "VAULT_07", gameId: "rocas", score: 41200, ago: "hace 12 min", color: "cyan" },
  { player: "GLITCHA", gameId: "bloque-buster", score: 28450, ago: "hace 18 min", color: "cyan" },
  { player: "ARKADYA", gameId: "serpentina", score: 7820, ago: "hace 24 min", color: "green" },
  { player: "CYBER_LU", gameId: "ranaria", score: 18900, ago: "hace 31 min", color: "yellow" },
];

// The five highest `best` marks in GAMES, in descending order.
export const TOP_PLAYERS: TopPlayer[] = [
  { player: "NEONFOX", score: 184220 },
  { player: "PX_KAI", score: 96400 },
  { player: "M00NRYU", score: 54190 },
  { player: "VAULT_07", score: 41200 },
  { player: "GLITCHA", score: 28450 },
];
