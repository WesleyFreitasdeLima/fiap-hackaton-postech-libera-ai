import Link from "next/link";
import { notFound } from "next/navigation";
import { creditRequests } from "@/data/creditRequests";
import { modalities } from "@/data/creditModalities";
import CreditRequestDetails from "./components/CreditRequestDetails";
import RequestComments from "./components/RequestComments";
import RequestPending from "./components/RequestPending";
import RequestProposal from "./components/RequestProposal";

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  layout: "mt-10 grid items-start gap-6 lg:grid-cols-2",
  comments: "mt-6",
};

export default async function DetalhesSolicitacao({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const request = creditRequests.find((item) => item.id === id);
  if (!request) notFound();

  const modality = modalities.find((item) => item.value === request.modality);
  if (!modality) {
    throw new Error(`Modalidade inválida na solicitação ${request.id}: ${request.modality}`);
  }

  return (
    <main className={styles.main}>
      <Link href="/minhas-solicitacoes" className={styles.back}>
        ← Voltar às minhas solicitações
      </Link>
      <p className={styles.eyebrow}>Solicitação {request.id}</p>
      <h1 className={styles.title}>Detalhes da solicitação</h1>
      <section className={styles.layout} aria-label="Informações da solicitação">
        <CreditRequestDetails key={`details-${request.id}`} request={request} modalityLabel={modality.label} />
        {request.status === "Aprovada" && request.proposal ? (
          <RequestProposal key={`proposal-${request.id}`} proposal={request.proposal} />
        ) : (
          <RequestPending key={`pending-${request.id}`} pendingDocument={request.pendingDocument} status={request.status} />
        )}
      </section>
      <div className={styles.comments}>
        <RequestComments key={`comments-${request.id}`} />
      </div>
    </main>
  );
}
