import { Notes } from "@repo/ui/Components/notes";
import { useNotesViewModel } from "./notes.view-model";

export default function NotesPage() {
  const vm = useNotesViewModel();
  const { document, sidebar } = vm;

  return (
    <Notes.Shell>
      <Notes.TopBar
        brand="Curator AI"
        tabs={vm.tabs}
        activeTab={vm.activeTab}
        searchPlaceholder="Search..."
        onSelectTab={vm.onSelectTab}
      />

      <Notes.Body>
        <Notes.Main>
          <Notes.Breadcrumbs items={document.breadcrumbs} />

          <Notes.Header title={document.title}>
            {document.meta.map((meta) => (
              <Notes.MetaPill key={meta.id} icon={meta.icon}>
                {meta.label}
              </Notes.MetaPill>
            ))}
            {document.tags.map((tag) => (
              <Notes.TagPill key={tag.id} tone={tag.tone}>
                {tag.label}
              </Notes.TagPill>
            ))}
          </Notes.Header>

          <Notes.Article>
            <Notes.Quote>{document.quote}</Notes.Quote>

            <Notes.SectionHeading>{document.objectivesHeading}</Notes.SectionHeading>
            <Notes.Paragraph>{document.objectivesDescription}</Notes.Paragraph>

            <Notes.Divider />

            <Notes.Checklist
              items={vm.checklist}
              onToggle={vm.onToggleChecklistItem}
            />

            <Notes.MediaRow>
              <Notes.SummaryCard label={document.summaryLabel}>
                {document.summaryBody}
              </Notes.SummaryCard>
              <Notes.ImagePlaceholder alt="Creative setup" />
            </Notes.MediaRow>

            <Notes.Paragraph>
              {document.closingBody}
              <Notes.InlineLink href={document.closingLinkHref}>
                {document.closingLinkLabel}
              </Notes.InlineLink>
              {document.closingTail}
            </Notes.Paragraph>
          </Notes.Article>

          <Notes.ToolbarDock>
            <Notes.FloatingToolbar onAction={vm.onToolbarAction} />
          </Notes.ToolbarDock>
        </Notes.Main>

        <Notes.RightPanel>
          <Notes.ReferencesSection
            title={sidebar.referencesTitle}
            references={sidebar.references}
            onOpenReference={vm.onOpenReference}
          />
          <Notes.GraphView title={sidebar.graphTitle} />
        </Notes.RightPanel>
      </Notes.Body>
    </Notes.Shell>
  );
}
