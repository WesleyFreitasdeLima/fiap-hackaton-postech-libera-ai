import Link from "next/link";
import { creditRequests } from "@/data/creditRequests";
import CreditRequestCard from "./components/CreditRequestCard";

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  description: "mt-4 max-w-xl text-base leading-7 text-text-muted sm:text-lg",
  list: "mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3",
  empty: "mt-10 text-text-muted",
};

export default function MinhasSolicitacoes() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Voltar à home
      </Link>

      <p className={styles.eyebrow}>Acompanhe seu crédito</p>
      <h1 className={styles.title}>Minhas solicitações</h1>
      <p className={styles.description}>
        Acompanhe suas solicitações de crédito. Os dados abaixo são fictícios e
        estão disponíveis apenas para demonstração.
      </p>

      {creditRequests.length === 0 ? (
        <p className={styles.empty}>Nenhuma solicitação encontrada.</p>
      ) : (
        <ul className={styles.list} aria-label="Solicitações de crédito">
          {creditRequests.map((request) => (
            <li key={request.id}>
              <CreditRequestCard request={request} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
