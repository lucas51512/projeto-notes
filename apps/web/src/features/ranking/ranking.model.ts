import type { TRankingUser } from "./ranking.types";

export function formatRankNumber(position: number): string {
  return String(position).padStart(2, "0");
}

export function formatGlobalRank(rank: number): string {
  return `#${rank.toLocaleString("pt-BR")}`;
}

export function findCurrentUser(users: TRankingUser[]): TRankingUser | undefined {
  return users.find((user) => user.isCurrentUser);
}

export function splitPodium(users: TRankingUser[]): {
  top: TRankingUser[];
  rest: TRankingUser[];
} {
  const sorted = [...users].sort((a, b) => a.position - b.position);
  return {
    top: sorted.slice(0, 3),
    rest: sorted.slice(3),
  };
}
