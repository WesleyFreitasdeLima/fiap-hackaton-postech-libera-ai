"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { isFinalizedRequest } from "@/data/creditRequests";
import type { CreditRequest } from "@/data/creditRequests";

const styles = {
  layout: "mt-10 grid items-start gap-6 lg:grid-cols-2",
  column: "space-y-6",
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
  details: "mt-5 space-y-3",
  row: "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border-card pb-3 text-sm",
  label: "text-text-muted",
  value: "font-semibold text-text-brand",
  status: "mt-4 inline-block rounded-full bg-accent-surface px-3 py-1 text-sm font-semibold text-text-brand",
  history: "mt-5 space-y-4",
  historyDate: "block text-xs font-semibold text-text-accent",
  historyText: "mt-1 block text-sm text-text-primary",
  form: "mt-5 space-y-4",
  field: "flex flex-col gap-2",
  fieldLabel: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  file: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-sm text-text-primary file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-accent-surface file:px-3 file:py-2 file:text-sm file:font-semibold file:text-text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  secondaryButton: "cursor-pointer rounded-xl border border-border-card px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  actions: "mt-5 flex flex-wrap gap-3",
  notice: "mt-4 rounded-xl border border-border-card bg-page p-4 text-sm leading-6 text-text-primary",
  comments: "mt-5 space-y-3",
  comment: "rounded-xl bg-page p-4 text-sm leading-6 text-text-primary",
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
  const [pendingAnswered, setPendingAnswered] = useState(false);
  const [comments, setComments] = useState<string[]>([]);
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
    ? "Cancelada"
    : decision === "aceita"
      ? "Proposta aceita"
      : decision === "recusada"
        ? "Proposta recusada"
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
    setNotice(`Proposta ${nextDecision} nesta tela. A resposta não foi enviada.`);
  }

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("comment") ?? "").trim();
    if (!text) {
      setNotice("Escreva um comentário antes de adicionar.");
      return;
    }
    setComments((previous) => [...previous, text]);
    form.reset();
    setNotice("Comentário adicionado nesta tela, mas não enviado ou salvo.");
  }

  function answerPending(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = String(new FormData(form).get("response") ?? "").trim();
    if (!response) {
      setNotice("Escreva uma resposta antes de continuar.");
      return;
    }
    setPendingAnswered(true);
    setNotice("Resposta registrada nesta tela. O documento não foi enviado ou salvo.");
    form.reset();
  }

  return (
    <>
      {notice && <p role="status" className={styles.notice}>{notice}</p>}
      <div className={styles.layout}>
        <div className={styles.column}>
          <section className={styles.card} aria-labelledby="request-summary">
            <h2 id="request-summary" className={styles.title}>Dados da solicitação</h2>
            <p className={styles.status}>{status}</p>
            <dl className={styles.details}>
              <div className={styles.row}><dt className={styles.label}>Modalidade</dt><dd className={styles.value}>{modalityLabel}</dd></div>
              <div className={styles.row}><dt className={styles.label}>Valor solicitado</dt><dd className={styles.value}>{currency.format(request.amount)}</dd></div>
              <div className={styles.row}><dt className={styles.label}>Prazo</dt><dd className={styles.value}>{request.installments} parcelas</dd></div>
              <div className={styles.row}><dt className={styles.label}>Data da solicitação</dt><dd className={styles.value}>{dateFormat.format(new Date(`${request.date}T00:00:00Z`))}</dd></div>
              <div className={styles.row}><dt className={styles.label}>Renda mensal</dt><dd className={styles.value}>{request.maskedIncome}</dd></div>
              <div className={styles.row}><dt className={styles.label}>Finalidade</dt><dd className={styles.value}>{request.purpose}</dd></div>
            </dl>
            {canCancel && (
              confirmCancel ? (
                <div className={styles.notice}>
                  <p>Deseja cancelar esta solicitação?</p>
                  <div className={styles.actions}>
                    <button type="button" className={styles.secondaryButton} onClick={() => {
                      setCancelled(true);
                      setConfirmCancel(false);
                      setNotice("Cancelamento exibido nesta tela, mas não enviado.");
                    }}>Confirmar cancelamento</button>
                    <button type="button" className={styles.button} onClick={() => setConfirmCancel(false)}>Voltar</button>
                  </div>
                </div>
              ) : (
                <div className={styles.actions}>
                  <button type="button" className={styles.secondaryButton} onClick={() => setConfirmCancel(true)}>Cancelar solicitação</button>
                </div>
              )
            )}
          </section>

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

        <div className={styles.column}>
          <section className={styles.card} aria-labelledby="request-pending">
            <h2 id="request-pending" className={styles.title}>Pendências</h2>
            {request.pendingDocument ? (
              <>
                <p className={styles.description}>
                  Documento solicitado: <strong>{request.pendingDocument}</strong>.
                </p>
                {pendingAnswered ? (
                  <p className={styles.notice}>Resposta não enviada; nenhum documento foi salvo.</p>
                ) : cancelled || finalized ? (
                  <p className={styles.description}>
                    {cancelled ? "Cancelamento não enviado." : "Solicitação finalizada."}
                  </p>
                ) : (
                  <form className={styles.form} onSubmit={answerPending}>
                    <div className={styles.field}>
                      <label htmlFor="pending-document" className={styles.fieldLabel}>Anexar documento</label>
                      <input id="pending-document" name="document" type="file" className={styles.file} aria-describedby="pending-document-help" required />
                      <p id="pending-document-help" className={styles.description}>Arquivos não são enviados ou salvos. Não utilize documentos reais.</p>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="pending-response" className={styles.fieldLabel}>Resposta</label>
                      <textarea id="pending-response" name="response" rows={3} className={styles.input} placeholder="Descreva sua resposta" required />
                    </div>
                    <button type="submit" className={styles.button}>Responder pendência</button>
                  </form>
                )}
              </>
            ) : (
              <p className={styles.description}>Nenhuma pendência nesta solicitação.</p>
            )}
          </section>

          <section className={styles.card} aria-labelledby="request-comments">
            <h2 id="request-comments" className={styles.title}>Comentários</h2>
            <p className={styles.description}>Comentários não são enviados ou salvos.</p>
            {comments.length > 0 && (
              <ul className={styles.comments}>
                {comments.map((comment, index) => <li key={index} className={styles.comment}>{comment}</li>)}
              </ul>
            )}
            <form className={styles.form} onSubmit={addComment}>
              <div className={styles.field}>
                <label htmlFor="comment" className={styles.fieldLabel}>Adicionar comentário</label>
                <textarea id="comment" name="comment" rows={3} className={styles.input} placeholder="Escreva um comentário" required />
              </div>
              <button type="submit" className={styles.button}>Adicionar comentário</button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}
