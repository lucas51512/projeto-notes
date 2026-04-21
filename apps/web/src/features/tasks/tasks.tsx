import { Notes } from "@repo/ui/Components/notes";
import { Tasks } from "@repo/ui/Components/tasks";
import { useTasksViewModel } from "./tasks.view-model";

export default function TasksPage() {
  const vm = useTasksViewModel();

  return (
    <Tasks.Shell>
      <Notes.TopBar
        brand="Curator AI"
        tabs={vm.tabs}
        activeTab={vm.activeTab}
        searchPlaceholder="Search tasks..."
        onSelectTab={vm.onSelectTab}
      />

      <Tasks.Body>
        <Tasks.PageHeader
          title="Tasks Kanban"
          subtitle="Manage your study goals and daily work cycles."
          actions={
            <>
              <Tasks.FilterButton onClick={vm.onFilter} />
              <Tasks.QuickAddButton onClick={vm.onQuickAdd} />
            </>
          }
        />

        <Tasks.Board>
          {vm.columns.map((column) => (
            <Tasks.Column
              key={column.id}
              title={column.title}
              count={column.count}
              tone={column.tone}
              onAdd={() => vm.onAddToColumn(column.id)}
            >
              {column.cards.map((card) => (
                <Tasks.Card
                  key={card.id}
                  card={card}
                  onOpen={vm.onOpenCard}
                  onMore={vm.onCardMore}
                />
              ))}
            </Tasks.Column>
          ))}
        </Tasks.Board>
      </Tasks.Body>

      <Tasks.FAB onClick={vm.onQuickAdd} />
    </Tasks.Shell>
  );
}
