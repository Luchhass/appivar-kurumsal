"use client";

import { useActionState, useState } from "react";
import { sendContactMessage, type ContactFormState } from "./contact-action";
import styles from "./contact-form.module.css";

const initialState: ContactFormState = { status: "idle", message: "" };
const emptyValues = { name: "", email: "", subject: "", message: "" };

const inputs = [
  { name: "name", label: "Adınız ve soyadınız", type: "text", autoComplete: "name", minLength: 2, maxLength: 100 },
  { name: "email", label: "E-posta adresiniz", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "subject", label: "Konu", type: "text", autoComplete: "off", minLength: 3, maxLength: 140 },
] as const;

export function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [state, submit, pending] = useActionState(async (previous: ContactFormState, formData: FormData) => {
    const result = await sendContactMessage(previous, formData);
    if (result.status === "success") setValues(emptyValues);
    return result;
  }, initialState);

  const messageError = state.fields?.message;

  return (
    <section className="screen screen-muted" id="mesaj-gonder" aria-labelledby="contact-form-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 className="section-title" id="contact-form-title">Bize yazın</h2>
          <p>Yeni bir ürün fikriniz, geliştirmek istediğiniz bir süreç veya çözüm bekleyen bir ihtiyacınız varsa bize anlatın.</p>
          <p>İhtiyacınızı birlikte netleştirip, projeniz için doğru teknoloji ve yol haritasını oluşturalım.</p>
        </div>

        <form className={styles.form} action={submit} aria-labelledby="contact-form-title" aria-busy={pending}>
          <div className={styles.fields}>
            {inputs.map(({ label, ...input }) => {
              const id = `contact-${input.name}`;
              const error = state.fields?.[input.name];

              return (
                <div className={input.name === "subject" ? styles.fullField : styles.field} key={input.name}>
                  <label htmlFor={id}>{label}</label>
                  <input
                    {...input}
                    id={id}
                    value={values[input.name]}
                    onChange={({ target: { value } }) => setValues((current) => ({ ...current, [input.name]: value }))}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    readOnly={pending}
                    required
                  />
                  {error && <p className={styles.error} id={`${id}-error`}>{error}</p>}
                </div>
              );
            })}

            <div className={styles.fullField}>
              <label htmlFor="contact-message">Mesajınız</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                minLength={10}
                maxLength={2000}
                value={values.message}
                onChange={({ target: { value } }) => setValues((current) => ({ ...current, message: value }))}
                aria-invalid={Boolean(messageError)}
                aria-describedby={messageError ? "contact-message-error" : undefined}
                readOnly={pending}
                required
              />
              {messageError && <p className={styles.error} id="contact-message-error">{messageError}</p>}
            </div>
          </div>

          <div className={styles.trap} aria-hidden="true">
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className={styles.actions}>
            <button className={`button ${styles.submit}`} type="submit" disabled={pending}>
              {pending ? "Gönderiliyor…" : "Mesajı gönder"}
            </button>
            <p className={styles.status} data-status={state.status} role="status">
              {pending ? "" : state.message}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
