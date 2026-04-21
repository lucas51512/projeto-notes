import type {
  RankingAchievementIcon,
  RankingAchievementModel,
  RankingRankTone,
  RankingUserModel,
} from "@repo/ui/Components/ranking";

export type TRankingUser = RankingUserModel;
export type TRankingRankTone = RankingRankTone;
export type TRankingAchievement = RankingAchievementModel;
export type TRankingAchievementIcon = RankingAchievementIcon;

export type TRankingProgress = {
  currentLevel: number;
  nextLevel: number;
  missingXp: number;
  globalRank: number;
  percent: number;
  weeklyAverage: string;
  sessionsCompleted: string;
};

export type TRankingDocument = {
  users: TRankingUser[];
  progress: TRankingProgress;
  achievements: TRankingAchievement[];
};
