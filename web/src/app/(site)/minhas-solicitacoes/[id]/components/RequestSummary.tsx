import type { CreditRequest } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  details: "mt-5 space-y-3",
  row: "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border-card pb-3 text-sm",
  label: "text-text-muted",
  value: "font-semibold text-text-brand",
  status: "mt-4 inline-block rounded-full bg-accent-surface px-3 py-1 text-sm font-semibold text-text-brand",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  secondaryButton: "cursor-pointer rounded-xl border border-border-card px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
  actions: "mt-5 flex flex-wrap gap-3",
  notice: "mt-4 rounded-xl border border-border-card bg-page p-4 text-sm leading-6 text-text-primary",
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
  confirmCancel: boolean;
  onChangeConfirmCancel: (confirm: boolean) => void;
  onCancel: () => void;
};

export default function RequestSummary({
  request,
  modalityLabel,
  status,
  canCancel,
  confirmCancel,
  onChangeConfirmCancel,
  onCancel,
}: Props) {
  return (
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
              <button type="button" className={styles.secondaryButton} onClick={onCancel}>Confirmar cancelamento</button>
              <button type="button" className={styles.button} onClick={() => onChangeConfirmCancel(false)}>Voltar</button>
            </div>
          </div>
        ) : (
          <div className={styles.actions}>
            <button type="button" className={styles.secondaryButton} onClick={() => onChangeConfirmCancel(true)}>Cancelar solicitação</button>
          </div>
        )
      )}
    </section>
  );
}
