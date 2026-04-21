import type { TPlansDocument } from "./plans.types";

export const plansDocument: TPlansDocument = {
  title: "Plano de Estudos Especialista",
  subtitle: "Auditores Fiscais & Consultores Estratégicos",
  progress: {
    label: "Progresso Geral",
    percent: 68,
    caption: "142 de 210 tópicos concluídos",
  },
  companion: {
    label: "AI Study Companion",
    message:
      "Sua performance em Direito Administrativo caiu 12%. Recomendo revisar 'Atos Administrativos' hoje.",
    stats: [
      { id: "cards", value: "24", caption: "Cards hoje", highlight: true },
      { id: "quiz", value: "18:00", caption: "Próximo quiz" },
    ],
  },
  phases: [
    {
      id: "phase-1",
      index: "Fase 01",
      title: "Foundations",
      description: "Princípios jurídicos centrais e bases de lógica matemática.",
      status: "done",
      statusLabel: "Concluído",
    },
    {
      id: "phase-2",
      index: "Fase 02",
      title: "Operational",
      description: "Normas contábeis e aplicação de legislação tributária.",
      status: "active",
      statusLabel: "Em curso",
    },
    {
      id: "phase-3",
      index: "Fase 03",
      title: "Advanced Concepts",
      description: "Procedimentos de auditoria complexos e casos estratégicos.",
      status: "locked",
      statusLabel: "Bloqueado",
    },
    {
      id: "phase-4",
      index: "Fase 04",
      title: "Mastery & Simulation",
      description: "Simulados finais e ajuste fino de performance.",
      status: "locked",
      statusLabel: "Bloqueado",
    },
  ],
  subjects: [
    {
      id: "auditoria",
      title: "Auditoria",
      icon: "audit",
      efficiency: { label: "88% Eficiência", tone: "high" },
      lastSessionLabel: "Última sessão: Ontem",
      progressCurrent: 45,
      progressTotal: 50,
      progressLabel: "Progresso",
      topicsLabel: "45/50 tópicos",
    },
    {
      id: "contabilidade",
      title: "Contabilidade",
      icon: "accounting",
      efficiency: { label: "72% Eficiência", tone: "medium" },
      lastSessionLabel: "Última sessão: Hoje, 09:00",
      progressCurrent: 22,
      progressTotal: 65,
      progressLabel: "Progresso",
      topicsLabel: "22/65 tópicos",
    },
    {
      id: "direito",
      title: "Direito Administrativo",
      icon: "law",
      efficiency: { label: "54% Eficiência", tone: "low" },
      lastSessionLabel: "Última sessão: 3 dias atrás",
      progressCurrent: 12,
      progressTotal: 40,
      progressLabel: "Progresso",
      topicsLabel: "12/40 tópicos",
    },
    {
      id: "estatistica",
      title: "Estatística",
      icon: "statistics",
      efficiency: { label: "N/A Eficiência", tone: "none" },
      lastSessionLabel: "Início agendado: Fase 03",
      progressCurrent: 0,
      progressTotal: 35,
      progressLabel: "Progresso",
      topicsLabel: "0/35 tópicos",
    },
  ],
  recommendation: {
    tag: "Next target",
    title: "Próximo Simulado Global",
    description:
      "Baseado no seu ritmo atual, você estará pronto para o simulado completo em 14 dias. Mantenha o foco em Auditoria.",
    ctaLabel: "Ver Detalhes",
  },
};

export const topBarTabs = ["Geral", "Planos", "Relatórios"] as const;
