export type TrainingPlan = {
  slug: string;
  number: string;
  name: string;
  summary: string;
  idealFor: string;
  cadence: string;
  features: string[];
  boundaries: string[];
};

export const trainingPlans: TrainingPlan[] = [
  {
    slug: "essencial",
    number: "01",
    name: "Essencial",
    summary: "Um planejamento individualizado para você treinar com autonomia e orientação profissional.",
    idealFor: "Quem procura um treino estruturado para seus objetivos e consegue conduzir a rotina com independência.",
    cadence: "Um único atendimento por mensagens, combinado durante os 30 dias contratados.",
    features: [
      "Treinamento personalizado a partir das informações iniciais",
      "Planejamento organizado em PDF",
      "Orientações para compreender e executar os exercícios",
      "Um atendimento pontual para dúvidas e possíveis ajustes relacionados ao treino",
    ],
    boundaries: [
      "O atendimento pontual acontece uma única vez durante a vigência",
      "O plano não inclui chamadas, videochamadas ou análise de vídeos de exercícios",
    ],
  },
  {
    slug: "evolucao",
    number: "02",
    name: "Evolução",
    summary: "Acompanhamento semanal para avaliar o processo, conversar sobre os movimentos e ajustar o treinamento.",
    idealFor: "Quem prefere ter um momento recorrente para revisar a execução, compartilhar dificuldades e acompanhar a evolução.",
    cadence: "Um dia fixo por semana, definido em conjunto. O horário é combinado e pode utilizar a janela das 12h às 14h quando for conveniente para ambos.",
    features: [
      "Planejamento individualizado e entrega em PDF",
      "Acompanhamento semanal via WhatsApp",
      "Análise de vídeos dos exercícios prescritos no dia de acompanhamento",
      "Feedback sobre o que está funcionando e o que precisa ser revisto",
      "Ajustes do treinamento conforme a avaliação semanal",
    ],
    boundaries: [
      "O atendimento ocorre no dia e horário previamente combinados",
      "O acompanhamento é semanal, não uma janela diária de disponibilidade",
    ],
  },
  {
    slug: "performance",
    number: "03",
    name: "Performance",
    summary: "Acompanhamento remoto intensivo, com contato diário e ajustes mais próximos do processo.",
    idealFor: "Quem valoriza contato frequente com o profissional, feedback sobre os movimentos e adaptações mais próximas da rotina.",
    cadence: "Atendimento online todos os dias, inclusive fins de semana e feriados, das 12h às 14h.",
    features: [
      "Planejamento individualizado e entrega em PDF",
      "Contato diário via WhatsApp durante a janela de atendimento",
      "Análise de vídeos dos exercícios previstos no treinamento",
      "Orientações e correções de execução",
      "Ajustes mais frequentes de treino e intensidade conforme a resposta do aluno",
    ],
    boundaries: [
      "A janela online é das 12h às 14h; não representa disponibilidade 24 horas",
      "Mensagens enviadas fora da janela serão respondidas conforme disponibilidade ou no próximo dia",
      "A análise de vídeos acompanha os exercícios prescritos, sem uma quota artificial de vídeos",
    ],
  },
];
