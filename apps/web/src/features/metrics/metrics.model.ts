import type { TMetricsDayGroup, TMetricsProject } from "./metrics.types";

export function formatElapsed(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hh = String(Math.floor(safe / 3600)).padStart(2, "0");
  const mm = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const ss = String(safe % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function totalEntries(groups: TMetricsDayGroup[]): number {
  return groups.reduce((acc, group) => acc + group.entries.length, 0);
}

export function normalizeProjectPercentages(
  projects: TMetricsProject[],
): TMetricsProject[] {
  if (projects.length === 0) return projects;
  const max = projects.reduce((acc, project) => Math.max(acc, project.percent), 0);
  if (max <= 0) return projects;
  return projects.map((project) => ({
    ...project,
    percent: Math.round((project.percent / max) * 100),
  }));
}
