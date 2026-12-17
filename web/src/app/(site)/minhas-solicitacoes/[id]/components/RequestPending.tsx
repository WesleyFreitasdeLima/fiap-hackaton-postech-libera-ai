"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { isFinalizedRequest } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
  form: "mt-5 space-y-4",
  field: "flex flex-col gap-2",
  fieldLabel: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  file: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-sm text-text-primary file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-accent-surface file:px-3 file:py-2 file:text-sm file:font-semibold file:text-text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  notice: "mt-4 rounded-xl border border-border-card bg-page p-4 text-sm leading-6 text-text-primary",
  error: "text-sm text-text-primary",
};

type Props = {
  pendingDocument?: string;
  status: string;
};

export default function RequestPending({ pendingDocument, status }: Props) {
  const [pendingAnswered, setPendingAnswered] = useState(false);
  const [error, setError] = useState("");

  function answerPending(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const response = String(new FormData(form).get("response") ?? "").trim();
    if (!response) {
      setError("Escreva uma resposta antes de continuar.");
      return;
    }
    setPendingAnswered(true);
    setError("");
    form.reset();
  }

  return (
    <section className={styles.card} aria-labelledby="request-pending">
      <h2 id="request-pending" className={styles.title}>Pendências</h2>
      {pendingDocument ? (
        <>
          <p className={styles.description}>
            Documento solicitado: <strong>{pendingDocument}</strong>.
          </p>
          {pendingAnswered ? (
            <p className={styles.notice}>Resposta não enviada; nenhum documento foi salvo.</p>
          ) : isFinalizedRequest(status) ? (
            <p className={styles.description}>Solicitação finalizada.</p>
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
              {error && <p role="alert" className={styles.error}>{error}</p>}
              <button type="submit" className={styles.button}>Responder pendência</button>
            </form>
          )}
        </>
      ) : (
        <p className={styles.description}>Nenhuma pendência nesta solicitação.</p>
      )}
    </section>
  );
}
