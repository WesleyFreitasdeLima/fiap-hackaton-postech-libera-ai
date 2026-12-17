import type { FormEventHandler } from "react";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  cardTitle: "text-xl font-semibold text-text-brand",
  cardDescription: "mt-2 text-sm leading-6 text-text-muted",
  form: "mt-7 space-y-5",
  field: "flex flex-col gap-2",
  label: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "w-full cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
};

type SimulationFormProps = {
  modalities: ReadonlyArray<{ value: string; label: string }>;
  error: string;
  onChange: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

export default function SimulationForm({
  modalities,
  error,
  onChange,
  onSubmit,
}: SimulationFormProps) {
  return (
    <section className={styles.card} aria-labelledby="simulation-form-title">
      <h2 id="simulation-form-title" className={styles.cardTitle}>
        Dados da simulação
      </h2>
      <p className={styles.cardDescription}>
        Escolha as condições que deseja simular.
      </p>

      <form className={styles.form} onChange={onChange} onSubmit={onSubmit}>
        <div className={styles.field}>
          <label htmlFor="modality" className={styles.label}>
            Modalidade
          </label>
          <select id="modality" name="modality" className={styles.input} defaultValue="" required>
            <option value="" disabled>Selecione uma modalidade</option>
            {modalities.map((modality) => (
              <option key={modality.value} value={modality.value}>
                {modality.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="amount" className={styles.label}>
            Valor desejado (R$)
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            inputMode="decimal"
            min="100"
            max="10000000"
            step="0.01"
            placeholder="Ex.: 10000,00"
            className={styles.input}
            aria-describedby="amount-help"
            required
          />
          <p id="amount-help" className="text-sm text-text-muted">
            Para esta demonstração, informe um valor entre R$ 100 e R$ 10 milhões.
          </p>
        </div>
        <div className={styles.field}>
          <label htmlFor="monthlyIncome" className={styles.label}>
            Renda mensal (R$)
          </label>
          <input
            id="monthlyIncome"
            name="monthlyIncome"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            placeholder="Ex.: 5000,00"
            className={styles.input}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="installments" className={styles.label}>
            Quantidade de parcelas
          </label>
          <input
            id="installments"
            name="installments"
            type="number"
            inputMode="numeric"
            min="1"
            max="36"
            step="1"
            placeholder="Ex.: 12"
            className={styles.input}
            aria-describedby="installments-help"
            required
          />
          <p id="installments-help" className="text-sm text-text-muted">
            Informe uma quantidade entre 1 e 36 parcelas mensais.
          </p>
        </div>
        <button type="submit" className={styles.button}>
          Simular crédito
        </button>
        {error && <p role="alert" className="text-sm text-text-primary">{error}</p>}
      </form>
    </section>
  );
}
