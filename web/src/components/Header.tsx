import Link from "next/link";

const styles = {
  header: "border-b border-border-header bg-surface/80",
  content: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6 sm:px-10",
  brand: "text-xl font-bold tracking-tight text-text-brand",
  logout: "cursor-pointer rounded-full border border-border-card px-4 py-2 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
};

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <span className={styles.brand}>CredLink</span>
        <Link href="/login" className={styles.logout}>
          Sair
        </Link>
      </div>
    </header>
  );
}
