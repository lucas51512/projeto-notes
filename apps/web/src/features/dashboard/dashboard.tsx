import { Dashboard } from "@repo/ui/Components/dashboard";
import { useDashboardViewModel } from "./dashboard.view-model";

export default function DashboardPage() {
  const vm = useDashboardViewModel();

  return (
    <Dashboard.Shell>
      <Dashboard.TopBar
        brand="Curator AI"
        activeTab={vm.activeTab}
        tabs={vm.tabs}
        searchPlaceholder="Search entries, tags, or concepts..."
      />
      <Dashboard.Canvas>
        <Dashboard.Hero
          title={
            <>
              {vm.greeting.lineOne}
              <br />
              {vm.greeting.lineTwo} {vm.greeting.emoji}
            </>
          }
          description={vm.description}
        />

        <Dashboard.BentoGrid>
          <Dashboard.LearningProgress
            eyebrow={vm.roadmap.eyebrow}
            title={vm.roadmap.title}
            percent={vm.roadmap.percent}
            percentLabel={vm.roadmap.percentLabel}
            steps={vm.roadmap.steps}
          />
          <Dashboard.FocusHours
            title={vm.focusHours.title}
            periodLabel={vm.focusHours.periodLabel}
            bars={vm.focusHours.bars}
            highlightIndex={vm.focusHours.highlightIndex}
            totalLabel={vm.focusHours.totalLabel}
            totalValue={vm.focusHours.totalValue}
            avgLabel={vm.focusHours.avgLabel}
            avgValue={vm.focusHours.avgValue}
          />
        </Dashboard.BentoGrid>

        <Dashboard.LowerGrid>
          <Dashboard.TopPriorities
            title={vm.priorities.title}
            countLabel={vm.priorities.countLabel}
            items={vm.priorities.items}
            addLabel={vm.priorities.addLabel}
            onAddTask={vm.priorities.onAddTask}
            onToggle={vm.priorities.onToggle}
          />
          <div className="notes:lg:col-span-2">
            <Dashboard.RecentNotes
              title={vm.recentNotes.title}
              viewAllLabel={vm.recentNotes.viewAllLabel}
              notes={vm.recentNotes.notes}
            />
          </div>
        </Dashboard.LowerGrid>
      </Dashboard.Canvas>
    </Dashboard.Shell>
  );
}
