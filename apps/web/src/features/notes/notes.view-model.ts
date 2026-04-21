import { useCallback, useMemo, useState } from "react";
import { currentNote, notesSidebar, topBarTabs } from "./notes.data";
import { formatProgress, toggleChecklistItem } from "./notes.model";
import type { TNotesChecklistItem } from "./notes.types";

export function useNotesViewModel() {
  const [checklist, setChecklist] = useState<TNotesChecklistItem[]>(
    currentNote.checklist,
  );
  const [activeTab, setActiveTab] = useState<string>(topBarTabs[0]);

  const handleToggle = useCallback((id: string) => {
    setChecklist((prev) => toggleChecklistItem(prev, id));
  }, []);

  const handleOpenReference = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("open reference", id);
  }, []);

  const handleToolbarAction = useCallback((action: string) => {
    // eslint-disable-next-line no-console
    console.info("toolbar action", action);
  }, []);

  const progress = useMemo(() => formatProgress(checklist), [checklist]);

  return {
    document: currentNote,
    sidebar: notesSidebar,
    tabs: [...topBarTabs],
    activeTab,
    checklist,
    progress,
    onSelectTab: setActiveTab,
    onToggleChecklistItem: handleToggle,
    onOpenReference: handleOpenReference,
    onToolbarAction: handleToolbarAction,
  };
}
