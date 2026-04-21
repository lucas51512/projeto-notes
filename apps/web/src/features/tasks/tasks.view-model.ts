import { useCallback, useState } from "react";
import { initialColumns, topBarTabs } from "./tasks.data";
import type { TTasksColumnModel } from "./tasks.types";

export function useTasksViewModel() {
  const [columns] = useState<TTasksColumnModel[]>(initialColumns);
  const [activeTab, setActiveTab] = useState<string>("Tasks");

  const handleFilter = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("open filter");
  }, []);

  const handleQuickAdd = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("quick add");
  }, []);

  const handleAddToColumn = useCallback((columnId: string) => {
    // eslint-disable-next-line no-console
    console.info("add to column", columnId);
  }, []);

  const handleOpenCard = useCallback((cardId: string) => {
    // eslint-disable-next-line no-console
    console.info("open card", cardId);
  }, []);

  const handleCardMore = useCallback((cardId: string) => {
    // eslint-disable-next-line no-console
    console.info("card menu", cardId);
  }, []);

  return {
    columns,
    tabs: [...topBarTabs],
    activeTab,
    onSelectTab: setActiveTab,
    onFilter: handleFilter,
    onQuickAdd: handleQuickAdd,
    onAddToColumn: handleAddToColumn,
    onOpenCard: handleOpenCard,
    onCardMore: handleCardMore,
  };
}
