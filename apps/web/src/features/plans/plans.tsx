import { Notes } from "@repo/ui/Components/notes";
import { Plans } from "@repo/ui/Components/plans";
import { usePlansViewModel } from "./plans.view-model";

export default function PlansPage() {
  const vm = usePlansViewModel();
  const { document } = vm;

  return (
    <Plans.Shell>
      <Notes.TopBar
        brand="Curator AI"
        tabs={vm.tabs}
        activeTab={vm.activeTab}
        searchPlaceholder="Search knowledge base..."
        onSelectTab={vm.onSelectTab}
      />

      <Plans.Body>
        <Plans.HeaderSection>
          <Plans.TitleBlock title={document.title} subtitle={document.subtitle}>
            <Plans.ProgressSummary
              label={document.progress.label}
              percent={document.progress.percent}
              caption={document.progress.caption}
            />
          </Plans.TitleBlock>

          <Plans.AICompanion
            label={document.companion.label}
            stats={document.companion.stats}
          >
            {document.companion.message}
          </Plans.AICompanion>
        </Plans.HeaderSection>

        <section className="notes:flex notes:flex-col notes:gap-4">
          <Plans.SectionHeading>Curriculum Flow</Plans.SectionHeading>
          <Plans.CurriculumGrid>
            {document.phases.map((phase) => (
              <Plans.PhaseCard key={phase.id} phase={phase} />
            ))}
          </Plans.CurriculumGrid>
        </section>

        <section className="notes:flex notes:flex-col notes:gap-4">
          <Plans.SectionHeading
            action={
              <Plans.SectionLink onClick={vm.onViewAllSubjects}>
                Ver todas as matérias
              </Plans.SectionLink>
            }
          >
            Matérias do Ciclo
          </Plans.SectionHeading>

          <Plans.SubjectsGrid>
            {document.subjects.map((subject) => (
              <Plans.SubjectCard
                key={subject.id}
                subject={subject}
                onOpen={vm.onOpenSubject}
              />
            ))}
            <Plans.AIRecommendationCard
              tag={document.recommendation.tag}
              title={document.recommendation.title}
              description={document.recommendation.description}
              ctaLabel={document.recommendation.ctaLabel}
              onCta={vm.onRecommendationCta}
            />
          </Plans.SubjectsGrid>
        </section>
      </Plans.Body>

      <Plans.FABStack onAsk={vm.onQuickAsk} onStart={vm.onStartSession} />
    </Plans.Shell>
  );
}
