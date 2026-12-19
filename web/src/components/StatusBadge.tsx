const styles = {
  badge: "inline-block rounded-full border px-3 py-1 text-sm font-semibold",
  blue: "border-blue-700 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-200",
  green: "border-green-700 bg-green-50 text-green-800 dark:border-green-400 dark:bg-green-950 dark:text-green-200",
  amber: "border-amber-600 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950 dark:text-amber-200",
  red: "border-red-700 bg-red-50 text-red-800 dark:border-red-400 dark:bg-red-950 dark:text-red-200",
  default: "border-border-card bg-page text-text-primary",
};

const statusColors = new Map([
  ["Solicitada", styles.blue],
  ["Em análise", styles.blue],
  ["Aprovada", styles.green],
  ["Contratada", styles.green],
  ["Pendente de doc.", styles.amber],
  ["Reprovada", styles.red],
  ["Cancelada", styles.red],
]);

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`${styles.badge} ${statusColors.get(status) ?? styles.default}`}>
      {status}
    </span>
  );
}
