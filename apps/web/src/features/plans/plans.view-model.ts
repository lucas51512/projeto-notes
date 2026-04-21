import { useCallback, useState } from "react";
import { plansDocument, topBarTabs } from "./plans.data";

export function usePlansViewModel() {
  const [activeTab, setActiveTab] = useState<string>("Planos");

  const handleOpenSubject = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("open subject", id);
  }, []);

  const handleStartSession = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("start study session");
  }, []);

  const handleQuickAsk = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("quick ask");
  }, []);

  const handleViewAllSubjects = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("view all subjects");
  }, []);

  const handleRecommendationCta = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("open recommendation");
  }, []);

  return {
    document: plansDocument,
    tabs: [...topBarTabs],
    activeTab,
    onSelectTab: setActiveTab,
    onOpenSubject: handleOpenSubject,
    onStartSession: handleStartSession,
    onQuickAsk: handleQuickAsk,
    onViewAllSubjects: handleViewAllSubjects,
    onRecommendationCta: handleRecommendationCta,
  };
}
