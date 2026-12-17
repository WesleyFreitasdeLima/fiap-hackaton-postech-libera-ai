"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import SimulationForm from "./components/SimulationForm";
import SimulationResult from "./components/SimulationResult";
import type { Simulation } from "./components/SimulationResult";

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
};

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
        <SimulationForm
          modalities={modalities}
          error={error}
          onChange={() => {
            setSimulation(null);
            setError("");
          }}
          onSubmit={handleSubmit}
        />

        <SimulationResult simulation={simulation} />
      </div>
    </main>
  );
}
