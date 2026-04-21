import { useCallback, useMemo, useState } from "react";
import {
  focusHoursMock,
  greetingMock,
  prioritiesMock,
  recentNotesMock,
  roadmapMock,
} from "./dashboard.data";
import {
  formatHours,
  formatPercent,
  greetingHeadline,
  tasksCountLabel,
} from "./dashboard.model";
import type { DashboardPriority } from "@repo/ui/Components/dashboard";

export function useDashboardViewModel() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [priorities, setPriorities] = useState<DashboardPriority[]>(
    prioritiesMock.items,
  );

  const greeting = useMemo(() => greetingHeadline(greetingMock), []);

  const togglePriority = useCallback((id: string) => {
    setPriorities((items) =>
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }, []);

  const addPriority = useCallback(() => {
    const id = `task-${Date.now()}`;
    setPriorities((items) => [
      ...items,
      { id, title: "New Focus Task", caption: "Unscheduled", done: false },
    ]);
  }, []);

  const focusTotalValue = useMemo(
    () => formatHours(focusHoursMock.totalHours),
    [],
  );
  const focusAvgValue = useMemo(
    () => formatHours(focusHoursMock.avgHours),
    [],
  );

  const roadmapPercentLabel = useMemo(
    () => formatPercent(roadmapMock.percent),
    [],
  );

  const tasksLabel = useMemo(
    () => tasksCountLabel(priorities.length),
    [priorities.length],
  );

  return {
    tabs: ["Dashboard", "Analytics"],
    activeTab,
    setActiveTab,

    greeting,
    description:
      "Your cognitive momentum is peaking. Today is an excellent day to dive into high-complexity architecture patterns.",

    roadmap: {
      eyebrow: roadmapMock.eyebrow,
      title: roadmapMock.title,
      percent: roadmapMock.percent,
      percentLabel: roadmapPercentLabel,
      steps: roadmapMock.steps,
    },

    focusHours: {
      title: focusHoursMock.title,
      periodLabel: focusHoursMock.periodLabel,
      bars: focusHoursMock.bars,
      highlightIndex: focusHoursMock.highlightIndex,
      totalLabel: "TOTAL",
      totalValue: focusTotalValue,
      avgLabel: "DAILY AVG",
      avgValue: focusAvgValue,
    },

    priorities: {
      title: "Top Priorities",
      countLabel: tasksLabel,
      items: priorities,
      addLabel: "+ Add Focus Task",
      onAddTask: addPriority,
      onToggle: togglePriority,
    },

    recentNotes: {
      title: "Recent Notes",
      viewAllLabel: "View all",
      notes: recentNotesMock.notes,
    },
  };
}

export type DashboardViewModel = ReturnType<typeof useDashboardViewModel>;
