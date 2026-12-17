"use client";

import { useEffect, useState } from "react";
import { isFinalizedRequest } from "@/data/creditRequests";
import type { CreditRequest } from "@/data/creditRequests";
import RequestSummary from "./RequestSummary";

const styles = {
  column: "space-y-6",
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
  details: "mt-5 space-y-3",
  row: "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border-card pb-3 text-sm",
  label: "text-text-muted",
  value: "font-semibold text-text-brand",
  history: "mt-5 space-y-4",
  historyDate: "block text-xs font-semibold text-text-accent",
  historyText: "mt-1 block text-sm text-text-primary",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  secondaryButton: "cursor-pointer rounded-xl border border-border-card px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  actions: "mt-5 flex flex-wrap gap-3",
  statusNotice: "rounded-xl border border-border-card bg-page p-4 text-sm leading-6 text-text-primary lg:col-span-2",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });
const deadlineFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});
const proposalValidityMs = 7 * 24 * 60 * 60 * 1000;

type Props = {
  request: CreditRequest;
  modalityLabel: string;
};

export default function CreditRequestDetails({ request, modalityLabel }: Props) {
  const [now, setNow] = useState<number | null>(null);
  const [decision, setDecision] = useState<"aceita" | "recusada" | null>(null);
  const [cancelled, setCancelled] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const updateTime = () => setNow(Date.now());
    const initialUpdate = window.setTimeout(updateTime, 0);
    const timer = window.setInterval(updateTime, 1000);
    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(timer);
    };
  }, []);

  const approvedAt = request.proposal ? new Date(request.proposal.approvedAt).getTime() : null;
  const deadline = approvedAt !== null ? approvedAt + proposalValidityMs : null;
  const finalized = isFinalizedRequest(request.status);
  const expired = !finalized && deadline !== null && now !== null && now >= deadline && decision === null;
  const status = cancelled
    ? "Cancelada apenas nesta tela"
    : decision === "aceita"
      ? "Proposta aceita apenas nesta tela"
      : decision === "recusada"
        ? "Proposta recusada apenas nesta tela"
        : expired
          ? "Prazo da proposta expirado"
          : request.status;
  const canDecide = approvedAt !== null && deadline !== null && now !== null
    && now >= approvedAt && !expired && !decision && !cancelled && !finalized;
  const canCancel = !cancelled && !finalized;

  function decideProposal(nextDecision: "aceita" | "recusada") {
    if (approvedAt === null || deadline === null || Date.now() < approvedAt
      || Date.now() >= deadline || cancelled || decision || finalized) {
      setNow(Date.now());
      setNotice("A proposta não está disponível para resposta.");
      return;
    }

    setDecision(nextDecision);
    setConfirmCancel(false);
    setNotice("");
  }

  return (
    <>
      {notice && <p role="status" className={styles.statusNotice}>{notice}</p>}
        <div className={styles.column}>
          <RequestSummary
            request={request}
            modalityLabel={modalityLabel}
            status={status}
            canCancel={canCancel}
            confirmCancel={confirmCancel}
            onChangeConfirmCancel={setConfirmCancel}
            onCancel={() => {
              setCancelled(true);
              setConfirmCancel(false);
              setNotice("");
            }}
          />

          <section className={styles.card} aria-labelledby="request-history">
            <h2 id="request-history" className={styles.title}>Andamento</h2>
            <ol className={styles.history}>
              {request.history.map((item, index) => (
                <li key={`${item.date}-${index}`}>
                  <time className={styles.historyDate} dateTime={item.date}>{dateFormat.format(new Date(`${item.date}T00:00:00Z`))}</time>
                  <span className={styles.historyText}>{item.description}</span>
                </li>
              ))}
            </ol>
          </section>

          {request.proposal && deadline !== null && (
            <section className={styles.card} aria-labelledby="request-proposal">
              <h2 id="request-proposal" className={styles.title}>Proposta aprovada</h2>
              <dl className={styles.details}>
                <div className={styles.row}><dt className={styles.label}>Valor proposto</dt><dd className={styles.value}>{currency.format(request.proposal.amount)}</dd></div>
                <div className={styles.row}><dt className={styles.label}>Taxa de juros</dt><dd className={styles.value}>{request.proposal.interestRate.toLocaleString("pt-BR")}% ao mês</dd></div>
                <div className={styles.row}><dt className={styles.label}>Prazo</dt><dd className={styles.value}>{request.proposal.installments} parcelas</dd></div>
                <div className={styles.row}><dt className={styles.label}>Válida até</dt><dd className={styles.value}>{deadlineFormat.format(new Date(deadline))} (horário de Brasília)</dd></div>
              </dl>
              <p className={styles.description}>
                {cancelled ? "Cancelamento não enviado." : decision ? "Resposta não enviada." : expired ? "Prazo encerrado; o cancelamento automático ainda não está integrado." : "A proposta expira 7 dias após a aprovação."}
              </p>
              <div className={styles.actions}>
                <button type="button" className={styles.button} disabled={!canDecide} onClick={() => decideProposal("aceita")}>Aceitar proposta</button>
                <button type="button" className={styles.secondaryButton} disabled={!canDecide} onClick={() => decideProposal("recusada")}>Recusar proposta</button>
              </div>
            </section>
          )}
        </div>

    </>
  );
}
