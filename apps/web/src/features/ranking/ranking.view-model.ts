import { useCallback, useMemo, useState } from "react";
import { rankingDocument, topBarTabs } from "./ranking.data";
import { formatGlobalRank } from "./ranking.model";

export function useRankingViewModel() {
  const [activeTab, setActiveTab] = useState<string>(topBarTabs[0]);

  const handleOpenUser = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("open user", id);
  }, []);

  const handleViewAllAchievements = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("view all achievements");
  }, []);

  const progressLabels = useMemo(() => {
    const { progress } = rankingDocument;
    return {
      nextLevelLabel: `Faltam para o Nível ${progress.nextLevel}`,
      missingXpLabel: `${progress.missingXp} XP`,
      globalRankLabel: "Global Rank",
      globalRankValue: formatGlobalRank(progress.globalRank),
    };
  }, []);

  return {
    tabs: [...topBarTabs],
    activeTab,
    onSelectTab: setActiveTab,

    users: rankingDocument.users,
    progress: rankingDocument.progress,
    progressLabels,
    achievements: rankingDocument.achievements,

    onOpenUser: handleOpenUser,
    onViewAllAchievements: handleViewAllAchievements,

    updatedAt: "Atualizado há 15 min",
  };
}
