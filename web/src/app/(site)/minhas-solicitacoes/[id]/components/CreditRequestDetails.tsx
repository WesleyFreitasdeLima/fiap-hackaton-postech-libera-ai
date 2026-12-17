"use client";

import { useEffect, useState } from "react";
import { isFinalizedRequest } from "@/data/creditRequests";
import type { CreditRequest } from "@/data/creditRequests";
import RequestProposal from "./RequestProposal";
import RequestSummary from "./RequestSummary";

const styles = {
  column: "space-y-6",
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  history: "mt-5 space-y-4",
  historyDate: "block text-xs font-semibold text-text-accent",
  historyText: "mt-1 block text-sm text-text-primary",
};

const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });
const proposalValidityMs = 7 * 24 * 60 * 60 * 1000;

type Props = {
  request: CreditRequest;
  modalityLabel: string;
};

export default function CreditRequestDetails({ request, modalityLabel }: Props) {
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

  const approvedAt = request.proposal ? new Date(request.proposal.approvedAt).getTime() : null;
  const deadline = approvedAt !== null ? approvedAt + proposalValidityMs : null;
  const finalized = isFinalizedRequest(request.status);
  const expired = !finalized && deadline !== null && now !== null && now >= deadline;
  const status = expired ? "Prazo da proposta expirado" : request.status;
  const canDecide = approvedAt !== null && deadline !== null && now !== null
    && now >= approvedAt && !expired && !finalized;

  return (
    <div className={styles.column}>
      <RequestSummary
        request={request}
        modalityLabel={modalityLabel}
        status={status}
        canCancel={!finalized}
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
        <RequestProposal
          proposal={request.proposal}
          deadline={deadline}
          expired={expired}
          canDecide={canDecide}
        />
      )}
    </div>
  );
}
