"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

const modalities = [
  { value: "pessoal", label: "Crédito pessoal", interestRate: 20 },
  { value: "financiamento", label: "Financiamento", interestRate: 15 },
];

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  description: "mt-4 max-w-xl text-base leading-7 text-text-muted sm:text-lg",
  columns: "mt-10 grid items-start gap-6 md:grid-cols-2",
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  cardTitle: "text-xl font-semibold text-text-brand",
  cardDescription: "mt-2 text-sm leading-6 text-text-muted",
  form: "mt-7 space-y-5",
  field: "flex flex-col gap-2",
  label: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "w-full cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
  disabledButton: "mt-6 w-full cursor-not-allowed rounded-xl border border-border-card bg-page px-4 py-3 text-sm font-semibold text-text-muted opacity-70",
  result: "mt-7 rounded-xl bg-accent-surface p-5",
  resultLabel: "text-sm font-semibold text-text-brand",
  resultValue: "mt-1 text-3xl font-semibold tracking-tight text-text-primary",
  detail: "flex justify-between gap-4 border-b border-border-card py-4 text-sm",
};

type Simulation = {
  amount: number;
  installment: number;
  total: number;
  installments: number;
  interestRate: number;
  interest: number;
  exceedsIncomeLimit: boolean;
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function SimularCredito() {
  const [simulation, setSimulation] = useState<Simulation | null>(null);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const amount = Number(form.get("amount"));
    const monthlyIncome = Number(form.get("monthlyIncome"));
    const installments = Number(form.get("installments"));
    const modality = modalities.find((item) => item.value === form.get("modality"));

    if (!modality) {
      setSimulation(null);
      setError("Selecione uma modalidade válida para simular.");
      return;
    }

    const installmentCents = Math.round(
      (amount * 100 * (1 + modality.interestRate / 100)) / installments,
    );
    const totalCents = installmentCents * installments;

    setError("");
    setSimulation({
      amount,
      installment: installmentCents / 100,
      total: totalCents / 100,
      installments,
      interestRate: modality.interestRate,
      interest: (totalCents - Math.round(amount * 100)) / 100,
      exceedsIncomeLimit: installmentCents * 10 > Math.round(monthlyIncome * 100) * 3,
    });
  }

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Voltar à home
      </Link>

      <p className={styles.eyebrow}>Simulação de crédito</p>
      <h1 className={styles.title}>Planeje seu crédito</h1>
      <p className={styles.description}>
        Informe os dados para conhecer o valor das parcelas e o custo total antes
        de solicitar.
      </p>

      <div className={styles.columns}>
        <section className={styles.card} aria-labelledby="simulation-form-title">
          <h2 id="simulation-form-title" className={styles.cardTitle}>
            Dados da simulação
          </h2>
          <p className={styles.cardDescription}>
            Escolha as condições que deseja simular.
          </p>

          <form
            className={styles.form}
            onChange={() => {
              setSimulation(null);
              setError("");
            }}
            onSubmit={handleSubmit}
          >
            <div className={styles.field}>
              <label htmlFor="modality" className={styles.label}>
                Modalidade
              </label>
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
              <label htmlFor="amount" className={styles.label}>
                Valor desejado (R$)
              </label>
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
              <label htmlFor="monthlyIncome" className={styles.label}>
                Renda mensal (R$)
              </label>
              <input
                id="monthlyIncome"
                name="monthlyIncome"
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                placeholder="Ex.: 5000,00"
                className={styles.input}
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="installments" className={styles.label}>
                Quantidade de parcelas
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
            <button type="submit" className={styles.button}>
              Simular crédito
            </button>
            {error && <p role="alert" className="text-sm text-text-primary">{error}</p>}
          </form>
        </section>

        <section className={styles.card} aria-labelledby="simulation-result-title">
          <h2 id="simulation-result-title" className={styles.cardTitle}>
            Resultado da simulação
          </h2>
          <p className={styles.cardDescription}>
            Confira os valores antes de seguir com uma solicitação.
          </p>

          <div aria-live="polite">
            {simulation ? (
              <>
                <div className={styles.result}>
                  <p className={styles.resultLabel}>Parcela estimada</p>
                  <p className={styles.resultValue}>
                    {currency.format(simulation.installment)}
                  </p>
                  <p className="mt-2 text-sm text-text-muted">
                    por mês, em {simulation.installments}{" "}
                    {simulation.installments === 1 ? "parcela" : "parcelas"}
                  </p>
                </div>
                <div className={styles.detail}>
                  <span className="text-text-muted">Valor desejado</span>
                  <strong className="text-text-brand">{currency.format(simulation.amount)}</strong>
                </div>
                <div className={styles.detail}>
                  <span className="text-text-muted">Taxa mensal</span>
                  <strong className="text-text-brand">{simulation.interestRate}%</strong>
                </div>
                <div className={styles.detail}>
                  <span className="text-text-muted">Total de juros estimado</span>
                  <strong className="text-text-brand">{currency.format(simulation.interest)}</strong>
                </div>
                <div className={styles.detail}>
                  <span className="text-text-muted">Custo total estimado</span>
                  <strong className="text-text-brand">{currency.format(simulation.total)}</strong>
                </div>
                <div className={`mt-6 rounded-xl border p-4 ${
                  simulation.exceedsIncomeLimit
                    ? "border-amber-600 dark:border-amber-400"
                    : "border-emerald-600 dark:border-emerald-400"
                }`}>
                  <p className="flex items-start gap-2 text-sm font-semibold text-text-primary">
                    <span
                      aria-hidden="true"
                      className={simulation.exceedsIncomeLimit
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-emerald-700 dark:text-emerald-400"}
                    >
                      {simulation.exceedsIncomeLimit ? "⚠" : "✓"}
                    </span>
                    {simulation.exceedsIncomeLimit
                      ? "Comprometimento de renda acima do limite"
                      : "Comprometimento de renda dentro do limite"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-text-muted">
                    {simulation.exceedsIncomeLimit
                      ? "O valor da parcela ultrapassa 30% da sua renda mensal. Esse aviso não impede uma solicitação de crédito."
                      : "O valor da parcela está dentro do limite de 30% da sua renda mensal."}
                  </p>
                </div>
              </>
            ) : (
              <div className={styles.result}>
                <p className={styles.resultLabel}>Sua simulação aparecerá aqui</p>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  Preencha os dados e selecione “Simular crédito” para visualizar
                  a parcela e o custo total.
                </p>
              </div>
            )}
          </div>

          <button type="button" className={styles.disabledButton} disabled>
            Solicitar crédito
          </button>

        </section>
      </div>
    </main>
  );
}
