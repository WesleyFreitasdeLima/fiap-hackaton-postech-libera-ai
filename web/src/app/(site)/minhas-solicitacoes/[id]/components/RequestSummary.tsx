import type { CreditRequest } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  details: "mt-5 space-y-3",
  row: "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border-card pb-3 text-sm",
  label: "text-text-muted",
  value: "font-semibold text-text-brand",
  status: "mt-4 inline-block rounded-full bg-accent-surface px-3 py-1 text-sm font-semibold text-text-brand",
  secondaryButton: "cursor-pointer rounded-xl border border-border-card px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  actions: "mt-5 flex flex-wrap gap-3",
  incomeWarning: "mt-5 rounded-xl border border-amber-600 p-4 dark:border-amber-400",
  incomeWarningTitle: "flex items-start gap-2 text-sm font-semibold text-text-primary",
  incomeWarningIcon: "text-amber-700 dark:text-amber-400",
  incomeWarningText: "mt-2 text-sm leading-6 text-text-muted",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

type Props = {
  request: CreditRequest;
  modalityLabel: string;
  status: string;
  canCancel: boolean;
};

export default function RequestSummary({
  request,
  modalityLabel,
  status,
  canCancel,
}: Props) {
  const isActive = ["Em análise", "Aprovada"].includes(status);
  const monthlyInstallment = request.proposal?.monthlyInstallment
    ?? request.amount / request.installments;
  const incomeLimit = request.income * 0.3;
  const exceedsIncomeLimit = monthlyInstallment > incomeLimit;
  const installmentLabel = request.proposal ? "Parcela da proposta" : "Parcela estimada";
  const installmentsLabel = request.proposal ? request.proposal.installments : request.installments;
  const commitmentDescription = request.proposal
    ? `A parcela da proposta de ${currency.format(monthlyInstallment)} ultrapassa 30% da renda mensal`
    : `A parcela estimada de ${currency.format(monthlyInstallment)} ultrapassa 30% da renda mensal`;

  return (
    <section className={styles.card} aria-labelledby="request-summary">
      <h2 id="request-summary" className={styles.title}>Dados da solicitação</h2>
      <p className={styles.status}>{status}</p>
      <dl className={styles.details}>
        <div className={styles.row}><dt className={styles.label}>Modalidade</dt><dd className={styles.value}>{modalityLabel}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Valor solicitado</dt><dd className={styles.value}>{currency.format(request.amount)}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Prazo</dt><dd className={styles.value}>{installmentsLabel} parcelas</dd></div>
        {isActive && (
          <div className={styles.row}><dt className={styles.label}>{installmentLabel}</dt><dd className={styles.value}>{currency.format(monthlyInstallment)}</dd></div>
        )}
        <div className={styles.row}><dt className={styles.label}>Data da solicitação</dt><dd className={styles.value}>{dateFormat.format(new Date(`${request.date}T00:00:00Z`))}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Renda mensal</dt><dd className={styles.value}>{currency.format(request.income)}</dd></div>
        <div className={styles.row}><dt className={styles.label}>Finalidade</dt><dd className={styles.value}>{request.purpose}</dd></div>
      </dl>
      {isActive && exceedsIncomeLimit && (
        <div className={styles.incomeWarning} role="alert">
          <p className={styles.incomeWarningTitle}>
            <span aria-hidden="true" className={styles.incomeWarningIcon}>⚠</span>
            Comprometimento de renda acima do limite
          </p>
          <p className={styles.incomeWarningText}>
            {commitmentDescription} de {currency.format(request.income)}.
          </p>
        </div>
      )}
      {canCancel && (
        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton}>Cancelar solicitação</button>
        </div>
      )}
    </section>
  );
}
