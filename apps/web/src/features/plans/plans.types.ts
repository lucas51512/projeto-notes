import type {
  PlansEfficiencyTone,
  PlansPhaseModel,
  PlansPhaseStatus,
  PlansSubjectIconKind,
  PlansSubjectModel,
} from "@repo/ui/Components/plans";

export type TPlansPhaseModel = PlansPhaseModel;
export type TPlansPhaseStatus = PlansPhaseStatus;
export type TPlansSubjectModel = PlansSubjectModel;
export type TPlansSubjectIconKind = PlansSubjectIconKind;
export type TPlansEfficiencyTone = PlansEfficiencyTone;

export type TPlansStat = {
  id: string;
  value: string;
  caption: string;
  highlight?: boolean;
};

export type TPlansProgress = {
  label: string;
  percent: number;
  caption: string;
};

export type TPlansAICompanion = {
  label: string;
  message: string;
  stats: TPlansStat[];
};

export type TPlansAIRecommendation = {
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
};

export type TPlansDocument = {
  title: string;
  subtitle: string;
  progress: TPlansProgress;
  companion: TPlansAICompanion;
  phases: TPlansPhaseModel[];
  subjects: TPlansSubjectModel[];
  recommendation: TPlansAIRecommendation;
};
