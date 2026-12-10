import Link from "next/link";

const styles = {
  page: "min-h-screen bg-page font-sans text-text-primary",
  header: "border-b border-border-header bg-surface/80",
  headerContent: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6 sm:px-10",
  brand: "text-xl font-bold tracking-tight text-text-brand",
  logout: "cursor-pointer rounded-full border border-border-card px-4 py-2 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
  main: "mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28",
  eyebrow: "text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-5 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl",
  description: "mt-4 max-w-xl text-base leading-7 text-text-muted sm:text-lg",
  navigation: "mt-12 grid gap-4 md:grid-cols-3",
  link: "group flex min-h-40 flex-col justify-between rounded-2xl border border-border-card bg-surface p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0",
  linkNumber: "text-xs font-semibold tracking-widest text-text-subtle",
  linkBottom: "flex items-end justify-between gap-4",
  linkLabel: "text-lg font-semibold text-text-brand",
  linkArrow: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-surface text-xl text-accent transition-colors duration-300 group-hover:bg-accent-surface-hover motion-reduce:transition-none",
};

const pages = [
  { href: "/simular-credito", label: "Simular crédito" },
  { href: "/solicitar-credito", label: "Solicitar crédito" },
  { href: "/minhas-solicitacoes", label: "Minhas solicitações" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <span className={styles.brand}>CredLink</span>
          <Link href="/login" className={styles.logout}>
            Sair
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>Seu crédito, mais perto</p>
        <h1 className={styles.title}>Bem-vindo, Nome do Cliente</h1>
        <p className={styles.description}>
          Escolha uma opção para começar ou acompanhar suas solicitações.
        </p>

        <nav className={styles.navigation} aria-label="Navegação principal">
          {pages.map((page, index) => (
            <Link key={page.href} href={page.href} className={styles.link}>
              <span className={styles.linkNumber} aria-hidden="true">
                0{index + 1}
              </span>
              <span className={styles.linkBottom}>
                <span className={styles.linkLabel}>{page.label}</span>
                <span className={styles.linkArrow} aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
