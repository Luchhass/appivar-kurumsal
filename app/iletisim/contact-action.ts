"use server";

import nodemailer from "nodemailer";
import { site } from "@/content/site";

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fields?: FieldErrors;
};

const emailPattern = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;
const headerBreak = /[\r\n\x00]/;

const success: ContactFormState = {
  status: "success",
  message: "Mesajınız gönderildi. Teşekkür ederiz.",
};

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (readText(formData, "website")) return success;

  const name = readText(formData, "name");
  const email = readText(formData, "email");
  const subject = readText(formData, "subject");
  const message = readText(formData, "message");

  const fields: FieldErrors = {};

  if (name.length < 2 || name.length > 100 || headerBreak.test(name)) {
    fields.name = "Adınızı ve soyadınızı 2 ile 100 karakter arasında girin.";
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    fields.email = "Geçerli bir e-posta adresi girin.";
  }
  if (subject.length < 3 || subject.length > 140 || headerBreak.test(subject)) {
    fields.subject = "Konuyu 3 ile 140 karakter arasında girin.";
  }
  if (message.length < 10 || message.length > 2_000) {
    fields.message = "Mesajınızı 10 ile 2.000 karakter arasında yazın.";
  }

  if (Object.keys(fields).length > 0) {
    return { status: "error", message: "Lütfen işaretli alanları kontrol edin.", fields };
  }

  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM?.trim() || user;

  if (!host || !from || !Number.isInteger(port) || port < 1 || port > 65_535 ||
      Boolean(user) !== Boolean(pass)) {
    return {
      status: "error",
      message: "Form üzerinden gönderim şu anda kullanılamıyor. Bize e-posta ile ulaşabilirsiniz.",
    };
  }

  const secure = port === 465;
  const loopback = host === "localhost" || host === "127.0.0.1" || host === "::1";

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS: !secure && !loopback,
      auth: user && pass ? { user, pass } : undefined,
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
    });

    await transport.sendMail({
      from,
      to: site.email,
      replyTo: { name, address: email },
      subject: `[Appivar İletişim] ${subject}`,
      text: `Ad Soyad: ${name}\nE-posta: ${email}\n\n${message}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    return success;
  } catch (error) {
    const code = error instanceof Error && "code" in error ? error.code : "unknown";
    console.error("Appivar iletişim formu SMTP hatası", code);

    return {
      status: "error",
      message: "Mesajınız gönderilemedi. Biraz sonra yeniden deneyebilir veya bize e-posta yazabilirsiniz.",
    };
  }
}
