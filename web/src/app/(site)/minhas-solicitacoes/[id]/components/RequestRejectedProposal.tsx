const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
};

export default function RequestRejectedProposal() {
  return (
    <section className={styles.card} aria-labelledby="request-rejected-proposal">
      <h2 id="request-rejected-proposal" className={styles.title}>Proposta não aprovada</h2>
      <p className={styles.description}>
        Após a análise, sua solicitação de crédito não foi aprovada.
        Para mais informações sobre o resultado, utilize os comentários abaixo.
      </p>
    </section>
  );
}
