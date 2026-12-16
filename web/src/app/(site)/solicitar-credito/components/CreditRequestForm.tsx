"use client";

import Link from "next/link";
import type { FormEvent } from "react";

const styles = {
  card: "mx-auto mt-10 max-w-2xl rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  cardTitle: "text-xl font-semibold text-text-brand",
  cardDescription: "mt-2 text-sm leading-6 text-text-muted",
  form: "mt-7 space-y-5",
  field: "flex flex-col gap-2",
  label: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  file: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-sm text-text-primary file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-accent-surface file:px-3 file:py-2 file:text-sm file:font-semibold file:text-text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  disabledButton: "w-full cursor-not-allowed rounded-xl border border-border-card bg-page px-4 py-3 text-sm font-semibold text-text-muted opacity-70",
  link: "font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
};

type CreditRequestFormProps = {
  modalities: ReadonlyArray<{ value: string; label: string }>;
};

export default function CreditRequestForm({ modalities }: CreditRequestFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className={styles.card} aria-labelledby="request-form-title">
      <h2 id="request-form-title" className={styles.cardTitle}>
        Dados da solicitação
      </h2>
      <p className={styles.cardDescription}>
        Antes de solicitar, faça uma{" "}
        <Link href="/simular-credito" className={styles.link}>
          simulação de crédito
        </Link>{" "}
        para conhecer a parcela e o custo total estimados.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="modality" className={styles.label}>Modalidade</label>
          <select id="modality" name="modality" className={styles.input} defaultValue="" required>
            <option value="" disabled>Selecione uma modalidade</option>
            {modalities.map((modality) => (
              <option key={modality.value} value={modality.value}>
                {modality.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="amount" className={styles.label}>Valor solicitado (R$)</label>
          <input
            id="amount"
            name="amount"
            type="number"
            inputMode="decimal"
            min="100"
            max="10000000"
            step="0.01"
            placeholder="Ex.: 10000,00"
            className={styles.input}
            aria-describedby="amount-help"
            required
          />
          <p id="amount-help" className="text-sm text-text-muted">
            Para esta demonstração, informe um valor entre R$ 100 e R$ 10 milhões.
          </p>
        </div>
        <div className={styles.field}>
          <label htmlFor="installments" className={styles.label}>
            Prazo (quantidade de parcelas mensais)
          </label>
          <input
            id="installments"
            name="installments"
            type="number"
            inputMode="numeric"
            min="1"
            max="36"
            step="1"
            placeholder="Ex.: 12"
            className={styles.input}
            aria-describedby="installments-help"
            required
          />
          <p id="installments-help" className="text-sm text-text-muted">
            Informe uma quantidade entre 1 e 36 parcelas mensais.
          </p>
        </div>
        <div className={styles.field}>
          <label htmlFor="monthlyIncome" className={styles.label}>Renda mensal (R$)</label>
          <input
            id="monthlyIncome"
            name="monthlyIncome"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            placeholder="Ex.: 5000,00"
            className={styles.input}
            aria-describedby="monthly-income-help"
            required
          />
          <p id="monthly-income-help" className="text-sm leading-6 text-amber-700 dark:text-amber-300">
            A parcela não deve comprometer mais de 30% da sua renda mensal.
            Este aviso não impede a solicitação, mas o analista será informado sobre o comprometimento da sua renda.
          </p>
        </div>
        <div className={styles.field}>
          <label htmlFor="purpose" className={styles.label}>Finalidade</label>
          <textarea
            id="purpose"
            name="purpose"
            rows={3}
            placeholder="Descreva a finalidade do crédito"
            className={styles.input}
            required
          />
        </div>
        <fieldset className="space-y-5">
          <legend className={styles.cardTitle}>Documentos</legend>
          <p className={styles.cardDescription}>
            Selecione seu documento de identidade e seu comprovante de renda.
          </p>
          <div className={styles.field}>
            <label htmlFor="identityDocument" className={styles.label}>Documento de identidade</label>
            <input id="identityDocument" name="identityDocument" type="file" className={styles.file} required />
          </div>
          <div className={styles.field}>
            <label htmlFor="incomeDocument" className={styles.label}>Comprovante de renda</label>
            <input id="incomeDocument" name="incomeDocument" type="file" className={styles.file} required />
          </div>
        </fieldset>
        <button type="submit" className={styles.disabledButton} disabled>
          Solicitar crédito
        </button>
        <p className="text-sm leading-6 text-text-muted">
          Envio indisponível nesta demonstração. Os dados e arquivos não são enviados nem salvos.
        </p>
      </form>
    </section>
  );
}
