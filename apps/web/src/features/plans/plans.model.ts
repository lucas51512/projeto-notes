import type { TPlansPhaseModel, TPlansSubjectModel } from "./plans.types";

export function countCompletedPhases(phases: TPlansPhaseModel[]): number {
  return phases.filter((phase) => phase.status === "done").length;
}

export function subjectProgressPercent(subject: TPlansSubjectModel): number {
  if (subject.progressTotal <= 0) return 0;
  return Math.round((subject.progressCurrent / subject.progressTotal) * 100);
}

export function overallTopicsCompleted(
  subjects: TPlansSubjectModel[],
): { current: number; total: number } {
  return subjects.reduce(
    (acc, subject) => ({
      current: acc.current + subject.progressCurrent,
      total: acc.total + subject.progressTotal,
    }),
    { current: 0, total: 0 },
  );
}
