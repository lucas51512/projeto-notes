import type {
  MetricsDayGroupModel,
  MetricsEntryModel,
  MetricsEntryTagTone,
  MetricsProjectRowModel,
  MetricsProjectTone,
} from "@repo/ui/Components/metrics";

export type TMetricsProject = MetricsProjectRowModel;
export type TMetricsProjectTone = MetricsProjectTone;
export type TMetricsEntry = MetricsEntryModel;
export type TMetricsEntryTagTone = MetricsEntryTagTone;
export type TMetricsDayGroup = MetricsDayGroupModel;

export type TMetricsTimer = {
  task: string;
  projectLabel: string;
  tagLabel: string;
  elapsedSeconds: number;
  isRunning: boolean;
};

export type TMetricsDocument = {
  timer: TMetricsTimer;
  projects: TMetricsProject[];
  groups: TMetricsDayGroup[];
};
