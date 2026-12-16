import Link from "next/link";
import CreditRequestForm from "./components/CreditRequestForm";

const modalities = [
  { value: "pessoal", label: "Crédito pessoal" },
  { value: "financiamento", label: "Financiamento" },
];

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  description: "mt-4 max-w-xl text-base leading-7 text-text-muted sm:text-lg",
};

export default function SolicitarCredito() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Voltar à home
      </Link>

      <p className={styles.eyebrow}>Solicitação de crédito</p>
      <h1 className={styles.title}>Solicite seu crédito</h1>
      <p className={styles.description}>
        Informe os dados da solicitação e anexe seus comprovantes.
      </p>

      <CreditRequestForm modalities={modalities} />
    </main>
  );
}
