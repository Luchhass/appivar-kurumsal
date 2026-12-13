"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { contact, contactFields, type ContactFieldName } from "@/content/contact";
import { sendContactMessage, type ContactFormState } from "./contact-action";
import styles from "./contact-form.module.css";

const initialState: ContactFormState = { status: "idle", message: "" };
const emptyValues: Record<ContactFieldName, string> = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [state, submit, pending] = useActionState(async (previous: ContactFormState, formData: FormData) => {
    const result = await sendContactMessage(previous, formData);
    if (result.status === "success") setValues(emptyValues);
    return result;
  }, initialState);

  return (
    <form className={styles.form} action={submit} aria-labelledby="contact-form-title" aria-busy={pending}>
      <h3 id="contact-form-title" className="subheading">{contact.formTitle}</h3>
      <div className={styles.fields}>
        {contactFields.map(({ name, label, type, error: _error, ...attributes }) => {
          const id = `contact-${name}`;
          const error = state.fields?.[name];
          const control = {
            ...attributes,
            id,
            name,
            value: values[name],
            onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const value = event.target.value;
              setValues((current) => ({ ...current, [name]: value }));
            },
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-error` : undefined,
            readOnly: pending,
            required: true,
          };

          return (
            <div key={name} className={styles.field} data-full={name === "subject" || name === "message"}>
              <label className="ui-label" htmlFor={id}>{label}</label>
              {type === "textarea" ? <textarea {...control} rows={4} /> : <input {...control} type={type} />}
              {error && <p className="small" id={`${id}-error`}>{error}</p>}
            </div>
          );
        })}
      </div>

      <div className="sr-only" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.actions}>
        <button className="button" type="submit" disabled={pending}>
          {pending ? contact.submitting : contact.submit}
          {!pending && <span aria-hidden="true">↗</span>}
        </button>
        <p className={`small ${styles.status}`} data-status={state.status} role="status">
          {pending ? "" : state.message}
        </p>
      </div>
    </form>
  );
}
