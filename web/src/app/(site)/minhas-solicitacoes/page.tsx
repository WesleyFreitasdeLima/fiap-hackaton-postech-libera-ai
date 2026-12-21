import Link from "next/link";
import { creditRequests, isFinalizedRequest } from "@/data/creditRequests";
import CreditRequestCard from "./components/CreditRequestCard";

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  description: "mt-4 max-w-xl text-base leading-7 text-text-muted sm:text-lg",
  section: "mt-12",
  sectionTitle: "text-xl font-semibold text-text-brand",
  list: "mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3",
  empty: "mt-4 text-text-muted",
};

export default function MinhasSolicitacoes() {
  const openRequests = creditRequests.filter((request) => !isFinalizedRequest(request.status));
  const finalizedRequests = creditRequests.filter((request) => isFinalizedRequest(request.status));

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Voltar à home
      </Link>

      <p className={styles.eyebrow}>Acompanhe seu crédito</p>
      <h1 className={styles.title}>Minhas solicitações</h1>
      <p className={styles.description}>
        Acompanhe suas solicitações de crédito. Dados fictícios.
      </p>

      <section className={styles.section} aria-labelledby="open-requests-title">
        <h2 id="open-requests-title" className={styles.sectionTitle}>Em aberto</h2>
        {openRequests.length === 0 ? (
          <p className={styles.empty}>Nenhuma solicitação em aberto.</p>
        ) : (
          <ul className={styles.list}>
            {openRequests.map((request) => (
              <li key={request.id}>
                <CreditRequestCard request={request} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section} aria-labelledby="finalized-requests-title">
        <h2 id="finalized-requests-title" className={styles.sectionTitle}>Finalizadas</h2>
        {finalizedRequests.length === 0 ? (
          <p className={styles.empty}>Nenhuma solicitação finalizada.</p>
        ) : (
          <ul className={styles.list}>
            {finalizedRequests.map((request) => (
              <li key={request.id}>
                <CreditRequestCard request={request} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
