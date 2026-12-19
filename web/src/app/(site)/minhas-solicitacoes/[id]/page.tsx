import Link from "next/link";
import { notFound } from "next/navigation";
import { creditRequests, isFinalizedRequest } from "@/data/creditRequests";
import { modalities } from "@/data/creditModalities";
import RequestComments from "./components/RequestComments";
import RequestDocuments from "./components/RequestDocuments";
import RequestProposal from "./components/RequestProposal";
import RequestRejectedProposal from "./components/RequestRejectedProposal";
import RequestSummary from "./components/RequestSummary";

const styles = {
  main: "mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20",
  back: "text-sm font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  eyebrow: "mt-10 text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  layout: "mt-10 grid items-start gap-6 lg:grid-cols-2",
  proposal: "mt-6",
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
        <RequestSummary
          key={`summary-${request.id}`}
          request={request}
          modalityLabel={modality.label}
          status={request.status}
          canCancel={!isFinalizedRequest(request.status)}
        />
        <RequestDocuments
          key={`documents-${request.id}`}
          submittedDocuments={request.submittedDocuments}
          pendingDocument={request.pendingDocument}
          status={request.status}
        />
      </section>
      {request.status === "Aprovada" && request.proposal && (
        <div className={styles.proposal}>
          <RequestProposal key={`proposal-${request.id}`} proposal={request.proposal} />
        </div>
      )}
      {request.status === "Reprovada" && (
        <div className={styles.proposal}>
          <RequestRejectedProposal key={`rejected-proposal-${request.id}`} reason={request.rejectionReason} />
        </div>
      )}
      <div className={styles.comments}>
        <RequestComments key={`comments-${request.id}`} initialComments={request.comments} />
      </div>
    </main>
  );
}
