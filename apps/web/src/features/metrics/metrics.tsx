import { Metrics } from "@repo/ui/Components/metrics";
import { useMetricsViewModel } from "./metrics.view-model";

export default function MetricsPage() {
  const vm = useMetricsViewModel();

  return (
    <Metrics.Shell>
      <Metrics.TopBar
        title="Metrics & Time"
        onExport={vm.onExport}
        onQuickAdd={vm.onQuickAdd}
      />

      <Metrics.Body>
        <Metrics.TimeTracker
          task={vm.task}
          onTaskChange={vm.onTaskChange}
          projectLabel={vm.projectLabel}
          tagLabel={vm.tagLabel}
          elapsedLabel={vm.elapsedLabel}
          isRunning={vm.isRunning}
          onToggle={vm.onToggleTimer}
        />

        <Metrics.SectionCard>
          <Metrics.SectionHeading>Top Projects</Metrics.SectionHeading>
          <Metrics.ProjectsList>
            {vm.projects.map((project) => (
              <Metrics.ProjectRow key={project.id} project={project} />
            ))}
          </Metrics.ProjectsList>
          <Metrics.ViewAllLink onClick={vm.onViewAllProjects}>
            View all projects
          </Metrics.ViewAllLink>
        </Metrics.SectionCard>

        <Metrics.EntriesSection>
          <Metrics.SectionHeading
            action={
              <Metrics.EntriesToolbar
                onFilter={vm.onFilter}
                onCalendar={vm.onCalendar}
              />
            }
          >
            Recent Study Entries
          </Metrics.SectionHeading>

          <Metrics.EntriesTable>
            {vm.groups.map((group) => (
              <div key={group.id}>
                <Metrics.DayHeader day={group.dayLabel} total={group.totalLabel} />
                {group.entries.map((entry, index) => (
                  <Metrics.EntryRow
                    key={entry.id}
                    entry={entry}
                    divider={index > 0}
                    onOpen={vm.onOpenEntry}
                  />
                ))}
              </div>
            ))}
          </Metrics.EntriesTable>
        </Metrics.EntriesSection>
      </Metrics.Body>

      <Metrics.FAB onClick={vm.onAddEntry} />
    </Metrics.Shell>
  );
}
