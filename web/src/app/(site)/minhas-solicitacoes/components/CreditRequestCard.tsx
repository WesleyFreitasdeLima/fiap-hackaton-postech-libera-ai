import Link from "next/link";
import { modalities } from "@/data/creditModalities";
import type { CreditRequest } from "@/data/creditRequests";

const styles = {
  card: "group flex h-full w-full cursor-pointer flex-col gap-5 rounded-2xl border border-border-card bg-surface p-6 text-left shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0",
  header: "flex w-full flex-wrap items-center justify-between gap-3",
  id: "text-xs font-semibold tracking-widest text-text-subtle",
  status: "rounded-full bg-accent-surface px-3 py-1 text-xs font-semibold text-text-brand",
  modality: "text-lg font-semibold text-text-brand",
  details: "grid w-full grid-cols-2 gap-4",
  label: "text-sm text-text-muted",
  value: "mt-1 block font-semibold text-text-brand",
  footer: "mt-auto flex w-full items-center justify-between gap-4 pt-2 text-sm font-semibold text-text-brand",
  arrow: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-surface text-xl text-accent transition-colors duration-300 group-hover:bg-accent-surface-hover motion-reduce:transition-none",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

export default function CreditRequestCard({ request }: { request: CreditRequest }) {
  const modality = modalities.find((item) => item.value === request.modality);
  if (!modality) {
    throw new Error(`Modalidade inválida na solicitação ${request.id}: ${request.modality}`);
  }

  return (
    <Link href={`/minhas-solicitacoes/${encodeURIComponent(request.id)}`} className={styles.card}>
      <span className={styles.header}>
        <span className={styles.id}>
          {request.id}
        </span>
        <span className={styles.status}>
          {request.status}
        </span>
      </span>
      <span className={styles.modality}>
        {modality.label}
      </span>
      <span className={styles.details}>
        <span className={styles.label}>
          Valor solicitado
          <span className={styles.value}>{currency.format(request.amount)}</span>
        </span>
        <span className={styles.label}>
          Prazo
          <span className={styles.value}>{request.installments} parcelas</span>
        </span>
        <span className={styles.label}>
          Data da solicitação
          <span className={styles.value}>
            {dateFormat.format(new Date(`${request.date}T00:00:00Z`))}
          </span>
        </span>
      </span>
      <span className={styles.footer}>
        Ver detalhes
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
}
