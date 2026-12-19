import { isFinalizedRequest } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  section: "mt-5",
  sectionWithBorder: "mt-5 border-t border-border-card pt-5",
  sectionTitle: "border-l-2 border-accent pl-2 text-xs font-bold uppercase tracking-wide text-text-muted",
  list: "mt-3 space-y-2",
  item: "flex items-center gap-2 rounded-xl border border-border-card bg-page px-4 py-3 text-sm text-text-primary",
  empty: "mt-3 text-sm leading-6 text-text-muted",
  form: "mt-4 space-y-3",
  field: "flex flex-col gap-2",
  fieldLabel: "text-sm text-text-brand",
  file: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-sm text-text-primary file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-accent-surface file:px-3 file:py-2 file:text-sm file:font-semibold file:text-text-brand focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "w-full cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
};

type Props = {
  submittedDocuments?: string[];
  pendingDocument?: string;
  status: string;
};

export default function RequestDocuments({ submittedDocuments = [], pendingDocument, status }: Props) {
  return (
    <section className={styles.card} aria-labelledby="request-documents">
      <h2 id="request-documents" className={styles.title}>Documentos</h2>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Documentos enviados</h3>
        {submittedDocuments.length > 0 ? (
          <ul className={styles.list}>
            {submittedDocuments.map((document) => (
              <li key={document} className={styles.item}>{document}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>Nenhum documento enviado.</p>
        )}
      </div>

      <div className={styles.sectionWithBorder}>
        <h3 className={styles.sectionTitle}>Documentos pendentes</h3>
        {pendingDocument && !isFinalizedRequest(status) ? (
          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="pending-document" className={styles.fieldLabel}>{pendingDocument}</label>
              <input id="pending-document" name="document" type="file" className={styles.file} />
            </div>
            <button type="button" className={styles.button}>Enviar documento</button>
          </form>
        ) : (
          <p className={styles.empty}>
            {isFinalizedRequest(status) ? "Solicitação finalizada." : "Nenhum documento pendente."}
          </p>
        )}
      </div>
    </section>
  );
}
