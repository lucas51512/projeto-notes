import { useCallback, useEffect, useMemo, useState } from "react";
import { metricsDocument } from "./metrics.data";
import { formatElapsed, normalizeProjectPercentages } from "./metrics.model";

export function useMetricsViewModel() {
  const [task, setTask] = useState<string>(metricsDocument.timer.task);
  const [elapsed, setElapsed] = useState<number>(
    metricsDocument.timer.elapsedSeconds,
  );
  const [isRunning, setIsRunning] = useState<boolean>(
    metricsDocument.timer.isRunning,
  );

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setElapsed((value) => value + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const handleToggleTimer = useCallback(() => {
    setIsRunning((value) => !value);
  }, []);

  const handleExport = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("export metrics");
  }, []);

  const handleQuickAdd = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("quick add entry");
  }, []);

  const handleFilter = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("filter entries");
  }, []);

  const handleCalendar = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("open calendar");
  }, []);

  const handleOpenEntry = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("open entry", id);
  }, []);

  const handleViewAllProjects = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("view all projects");
  }, []);

  const handleAddEntry = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("add entry");
  }, []);

  const projects = useMemo(
    () => normalizeProjectPercentages(metricsDocument.projects),
    [],
  );

  return {
    task,
    onTaskChange: setTask,
    elapsedLabel: formatElapsed(elapsed),
    isRunning,
    onToggleTimer: handleToggleTimer,
    projectLabel: metricsDocument.timer.projectLabel,
    tagLabel: metricsDocument.timer.tagLabel,

    projects,
    groups: metricsDocument.groups,

    onExport: handleExport,
    onQuickAdd: handleQuickAdd,
    onFilter: handleFilter,
    onCalendar: handleCalendar,
    onOpenEntry: handleOpenEntry,
    onViewAllProjects: handleViewAllProjects,
    onAddEntry: handleAddEntry,
  };
}
