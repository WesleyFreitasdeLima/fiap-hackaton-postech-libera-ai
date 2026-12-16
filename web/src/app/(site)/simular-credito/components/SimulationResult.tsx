import Link from "next/link";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  cardTitle: "text-xl font-semibold text-text-brand",
  cardDescription: "mt-2 text-sm leading-6 text-text-muted",
  button: "mt-6 block w-full rounded-xl bg-accent-surface px-4 py-3 text-center text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
  disabledButton: "mt-6 w-full cursor-not-allowed rounded-xl border border-border-card bg-page px-4 py-3 text-sm font-semibold text-text-muted opacity-70",
  result: "mt-7 rounded-xl bg-accent-surface p-5",
  resultLabel: "text-sm font-semibold text-text-brand",
  resultValue: "mt-1 text-3xl font-semibold tracking-tight text-text-primary",
  detail: "flex justify-between gap-4 border-b border-border-card py-4 text-sm",
};

export type Simulation = {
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

export default function SimulationResult({ simulation }: { simulation: Simulation | null }) {
  return (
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

      {simulation ? (
        <Link href="/solicitar-credito" className={styles.button}>
          Solicitar crédito
        </Link>
      ) : (
        <button type="button" className={styles.disabledButton} disabled>
          Solicitar crédito
        </button>
      )}
    </section>
  );
}
