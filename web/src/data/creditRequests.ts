export type CreditRequest = {
  id: string;
  modality: string;
  amount: number;
  installments: number;
  date: string;
  status: string;
  purpose: string;
  maskedIncome: string;
  history: { date: string; description: string }[];
  pendingDocument?: string;
  proposal?: {
    amount: number;
    interestRate: number;
    installments: number;
    approvedAt: string;
  };
};

export function isFinalizedRequest(status: string) {
  return ["Contratada", "Reprovada", "Cancelada"].includes(status);
}

export const creditRequests: CreditRequest[] = [
  {
    id: "CL-0001",
    modality: "pessoal",
    amount: 10000,
    installments: 12,
    date: "2026-11-18",
    status: "Em análise",
    purpose: "Reforma residencial",
    maskedIncome: "R$ ••••,••",
    history: [
      { date: "2026-11-18", description: "Solicitação recebida." },
      { date: "2026-11-20", description: "Solicitação em análise." },
      { date: "2026-11-21", description: "Documento complementar solicitado." },
    ],
    pendingDocument: "Comprovante de renda atualizado",
  },
  {
    id: "CL-0002",
    modality: "financiamento",
    amount: 25000,
    installments: 24,
    date: "2026-10-25",
    status: "Aprovada",
    purpose: "Aquisição de veículo",
    maskedIncome: "R$ ••••,••",
    history: [
      { date: "2026-10-25", description: "Solicitação recebida." },
      { date: "2026-11-01", description: "Solicitação em análise." },
      { date: "2026-12-15", description: "Proposta aprovada e disponibilizada." },
    ],
    proposal: {
      amount: 24000,
      interestRate: 1.8,
      installments: 24,
      approvedAt: "2026-12-15T12:00:00Z",
    },
  },
  {
    id: "CL-0004",
    modality: "pessoal",
    amount: 8000,
    installments: 12,
    date: "2026-08-03",
    status: "Contratada",
    purpose: "Despesas pessoais",
    maskedIncome: "R$ ••••,••",
    history: [
      { date: "2026-08-03", description: "Solicitação recebida." },
      { date: "2026-08-10", description: "Crédito contratado." },
    ],
  },
  {
    id: "CL-0005",
    modality: "financiamento",
    amount: 30000,
    installments: 36,
    date: "2026-07-14",
    status: "Reprovada",
    purpose: "Aquisição de veículo",
    maskedIncome: "R$ ••••,••",
    history: [
      { date: "2026-07-14", description: "Solicitação recebida." },
      { date: "2026-07-21", description: "Solicitação reprovada após análise." },
    ],
  },
  {
    id: "CL-0006",
    modality: "pessoal",
    amount: 6000,
    installments: 12,
    date: "2026-06-08",
    status: "Cancelada",
    purpose: "Reforma residencial",
    maskedIncome: "R$ ••••,••",
    history: [
      { date: "2026-06-08", description: "Solicitação recebida." },
      { date: "2026-06-10", description: "Solicitação cancelada." },
    ],
  },
];
