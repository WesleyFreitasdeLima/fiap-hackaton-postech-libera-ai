"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

const styles = {
  page: "min-h-screen bg-page font-sans text-text-primary",
  main: "mx-auto flex max-w-6xl justify-center px-6 py-16 sm:px-10 sm:py-24",
  card: "w-full max-w-md rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-10",
  eyebrow: "text-xs font-bold uppercase tracking-[0.2em] text-text-accent",
  title: "mt-4 text-3xl font-semibold tracking-tight text-text-primary",
  form: "mt-8",
  fields: "space-y-5",
  field: "flex flex-col gap-2",
  label: "text-sm font-semibold text-text-brand",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "mt-7 w-full cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
  footer: "mt-6 text-center text-sm text-text-muted",
  link: "font-semibold text-text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
};

export default function Cadastro() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/login");
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="cadastro-title">
          <p className={styles.eyebrow}>Bem-vindo ao CredLink</p>
          <h1 id="cadastro-title" className={styles.title}>
            Crie sua conta
          </h1>

          <form className={styles.form} method="post" onSubmit={handleSubmit}>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Seu nome"
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="cpf" className={styles.label}>
                  CPF
                </label>
                <input
                  id="cpf"
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="Seu CPF"
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="seu@email.com"
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="password" className={styles.label}>
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Sua senha"
                  className={styles.input}
                />
              </div>
            </div>
            <button type="submit" className={styles.button}>
              Cadastrar
            </button>
          </form>

          <p className={styles.footer}>
            Já tem conta?{" "}
            <Link href="/login" className={styles.link}>
              Entrar
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
