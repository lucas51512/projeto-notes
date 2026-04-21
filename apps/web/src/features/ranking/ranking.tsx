import { Ranking } from "@repo/ui/Components/ranking";
import { useRankingViewModel } from "./ranking.view-model";

export default function RankingPage() {
  const vm = useRankingViewModel();

  return (
    <Ranking.Shell>
      <Ranking.TopBar
        title="Leaderboard"
        tabs={vm.tabs}
        activeTab={vm.activeTab}
        onSelectTab={vm.onSelectTab}
      />

      <Ranking.Body>
        <Ranking.MainColumn>
          <Ranking.SectionHeader title="Ranking Geral" meta={vm.updatedAt} />
          <Ranking.Table>
            {vm.users.map((user) => (
              <Ranking.Row key={user.id} user={user} onOpen={vm.onOpenUser} />
            ))}
          </Ranking.Table>
        </Ranking.MainColumn>

        <Ranking.SidePanel>
          <Ranking.ProgressCard>
            <Ranking.CardTitle icon={Ranking.StarIcon}>
              Seu Progresso
            </Ranking.CardTitle>
            <Ranking.ProgressHeader
              nextLevelLabel={vm.progressLabels.nextLevelLabel}
              missingXpLabel={vm.progressLabels.missingXpLabel}
              globalRankLabel={vm.progressLabels.globalRankLabel}
              globalRankValue={vm.progressLabels.globalRankValue}
            />
            <Ranking.ProgressBar percent={vm.progress.percent} />
            <Ranking.StatsRow>
              <Ranking.StatBox
                label="Média semanal"
                value={vm.progress.weeklyAverage}
              />
              <Ranking.StatBox
                label="Sessões"
                value={vm.progress.sessionsCompleted}
              />
            </Ranking.StatsRow>
          </Ranking.ProgressCard>

          <Ranking.AchievementsCard>
            <Ranking.CardTitle icon={Ranking.AwardIcon}>
              Conquistas Recentes
            </Ranking.CardTitle>
            {vm.achievements.map((achievement) => (
              <Ranking.Achievement
                key={achievement.id}
                achievement={achievement}
                muted={achievement.icon === "lock"}
              />
            ))}
            <Ranking.AchievementsLink onClick={vm.onViewAllAchievements}>
              Ver todas as conquistas
            </Ranking.AchievementsLink>
          </Ranking.AchievementsCard>
        </Ranking.SidePanel>
      </Ranking.Body>
    </Ranking.Shell>
  );
}
