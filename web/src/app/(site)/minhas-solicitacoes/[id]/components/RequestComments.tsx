"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { RequestComment } from "@/data/creditRequests";

const styles = {
  card: "rounded-2xl border border-border-card bg-surface p-6 shadow-sm sm:p-8",
  title: "text-xl font-semibold text-text-brand",
  description: "mt-2 text-sm leading-6 text-text-muted",
  comments: "mt-5 space-y-3",
  comment: "w-fit max-w-full rounded-xl p-4 text-sm leading-6 text-text-primary sm:max-w-[80%]",
  clientComment: "ml-auto border border-border-card bg-accent-surface",
  analystComment: "border border-border-card bg-page",
  author: "mb-1 block text-xs font-semibold text-text-brand",
  message: "whitespace-pre-wrap break-words",
  empty: "mt-5 text-sm text-text-muted",
  form: "mt-5 space-y-4",
  field: "flex flex-col gap-2",
  fieldLabel: "text-sm font-semibold text-text-brand",
  error: "text-sm text-text-primary",
  input: "w-full rounded-xl border border-border-card bg-page px-4 py-3 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  button: "cursor-pointer rounded-xl bg-accent-surface px-4 py-3 text-sm font-semibold text-text-brand transition-colors duration-300 hover:bg-accent-surface-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
};

type Props = {
  initialComments: RequestComment[];
};

export default function RequestComments({ initialComments }: Props) {
  const [comments, setComments] = useState<RequestComment[]>(initialComments);
  const [error, setError] = useState("");

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("comment") ?? "").trim();
    if (!text) {
      setError("Escreva um comentário antes de adicionar.");
      return;
    }
    setError("");
    setComments((previous) => [...previous, { author: "cliente", text }]);
    form.reset();
  }

  return (
    <section className={styles.card} aria-labelledby="request-comments">
      <h2 id="request-comments" className={styles.title}>Comentários</h2>
      <p className={styles.description}>Comentários não são enviados ou salvos.</p>
      {comments.length > 0 ? (
        <ul className={styles.comments}>
          {comments.map((comment, index) => (
            <li
              key={index}
              className={`${styles.comment} ${comment.author === "cliente" ? styles.clientComment : styles.analystComment}`}
            >
              <span className={styles.author}>{comment.author === "cliente" ? "Você" : "Analista"}</span>
              <p className={styles.message}>{comment.text}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Nenhum comentário nesta solicitação.</p>
      )}
      <form className={styles.form} onSubmit={addComment}>
        <div className={styles.field}>
          <label htmlFor="comment" className={styles.fieldLabel}>Adicionar comentário</label>
          <textarea id="comment" name="comment" rows={3} className={styles.input} placeholder="Escreva um comentário" required />
        </div>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        <button type="submit" className={styles.button}>Adicionar comentário</button>
      </form>
    </section>
  );
}
