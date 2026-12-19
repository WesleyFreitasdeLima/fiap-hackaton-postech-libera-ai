"use client";

import { useEffect, useState } from "react";
import type { CreditRequest } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
  details: "mt-5 space-y-3",
  row: "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border-card pb-3 text-sm",
  label: "text-text-muted",
  value: "font-semibold text-text-brand",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  secondaryButton: "cursor-pointer rounded-xl border border-border-card px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  actions: "mt-5 flex flex-wrap gap-3",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
const deadlineFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

type Props = {
  proposal: NonNullable<CreditRequest["proposal"]>;
};

const proposalValidityMs = 7 * 24 * 60 * 60 * 1000;

export default function RequestProposal({ proposal }: Props) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(Date.now());
    const initialUpdate = window.setTimeout(updateTime, 0);
    const timer = window.setInterval(updateTime, 1000);
    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(timer);
    };
  }, []);

  const approvedAt = new Date(proposal.approvedAt).getTime();
  const deadline = approvedAt + proposalValidityMs;
  const expired = now !== null && now >= deadline;
  const canDecide = now !== null && now >= approvedAt && !expired;

  return (
    <section className={styles.card} aria-labelledby="request-proposal">
      <h2 id="request-proposal" className={styles.title}>Proposta aprovada</h2>
      <dl className={styles.details}>
        <div className={styles.row}><dt className={styles.label}>Valor proposto</dt><dd className={styles.value}>{currency.format(proposal.amount)}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Taxa de juros</dt><dd className={styles.value}>{proposal.interestRate.toLocaleString("pt-BR")}% ao mês</dd></div>
        <div className={styles.row}><dt className={styles.label}>Prazo</dt><dd className={styles.value}>{proposal.installments} parcelas</dd></div>
        <div className={styles.row}><dt className={styles.label}>Parcela mensal</dt><dd className={styles.value}>{currency.format(proposal.monthlyInstallment)}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Válida até</dt><dd className={styles.value}>{deadlineFormat.format(new Date(deadline))} (horário de Brasília)</dd></div>
      </dl>
      <p className={styles.description}>
        {expired ? "Prazo encerrado; o cancelamento automático ainda não está integrado." : "A proposta expira 7 dias após a aprovação."}
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} disabled={!canDecide}>Aceitar proposta</button>
        <button type="button" className={styles.secondaryButton} disabled={!canDecide}>Recusar proposta</button>
      </div>
    </section>
  );
}
