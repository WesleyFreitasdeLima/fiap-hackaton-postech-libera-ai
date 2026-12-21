export type RequestComment = {
  author: "cliente" | "analista";
  text: string;
};

export type CreditRequest = {
  id: string;
  modality: string;
  amount: number;
  installments: number;
  date: string;
  status: string;
  purpose: string;
  income: number;
  comments: RequestComment[];
  history: { date: string; description: string }[];
  submittedDocuments?: string[];
  pendingDocument?: string;
  rejectionReason?: string;
  proposal?: {
    amount: number;
    interestRate: number;
    installments: number;
    monthlyInstallment: number;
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
    income: 1500,
    comments: [
      { author: "analista", text: "Olá! Para continuar a análise, precisamos de um comprovante de renda atualizado." },
      { author: "cliente", text: "Olá! Vou providenciar o documento e anexá-lo à solicitação." },
      { author: "analista", text: "Obrigado! Assim que o documento for recebido, continuaremos a análise." },
    ],
    submittedDocuments: ["Documento de identidade"],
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
    income: 8200,
    comments: [
      { author: "cliente", text: "Olá! Gostaria de saber se minha solicitação já foi analisada." },
      { author: "analista", text: "Olá! Sua solicitação foi aprovada. Você pode consultar a proposta nesta página." },
    ],
    submittedDocuments: ["Documento de identidade", "Comprovante de renda"],
    history: [
      { date: "2026-10-25", description: "Solicitação recebida." },
      { date: "2026-11-01", description: "Solicitação em análise." },
      { date: "2026-12-15", description: "Proposta aprovada e disponibilizada." },
    ],
    proposal: {
      amount: 24000,
      interestRate: 1.8,
      installments: 24,
      monthlyInstallment: 1244.55,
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
    income: 4800,
    comments: [
      { author: "analista", text: "Sua proposta está disponível para contratação." },
      { author: "cliente", text: "Obrigado pelas informações. Já aceitei a proposta." },
    ],
    submittedDocuments: ["Documento de identidade", "Comprovante de renda"],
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
    income: 7300,
    rejectionReason: "Após a análise, sua solicitação de crédito não foi aprovada. Para mais informações sobre o resultado, utilize os comentários abaixo.",
    comments: [
      { author: "cliente", text: "Gostaria de acompanhar o resultado da minha solicitação." },
      { author: "analista", text: "Olá! A análise foi concluída e a solicitação não foi aprovada." },
    ],
    submittedDocuments: ["Documento de identidade", "Comprovante de renda"],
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
    income: 3900,
    comments: [
      { author: "cliente", text: "Solicitei o cancelamento porque não preciso mais do crédito." },
      { author: "analista", text: "Entendido! Sua solicitação foi cancelada." },
    ],
    submittedDocuments: ["Documento de identidade", "Comprovante de renda"],
    history: [
      { date: "2026-06-08", description: "Solicitação recebida." },
      { date: "2026-06-10", description: "Solicitação cancelada." },
    ],
  },
];
