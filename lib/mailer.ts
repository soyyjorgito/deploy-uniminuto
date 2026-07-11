import nodemailer, { type Transporter } from "nodemailer";

// `next dev` reevalúa los módulos en cada recompilación: sin colgar el singleton
// de globalThis, cada hot-reload abriría una conexión SMTP nueva.
const globalForMailer = globalThis as typeof globalThis & {
  transporter?: Transporter;
};

export function getTransporter(): Transporter {
  if (globalForMailer.transporter) return globalForMailer.transporter;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error(
      "Faltan SMTP_USER y/o SMTP_PASS. Defínelas en .env.local (ver .env.example).",
    );
  }

  // El atajo `service` resuelve host, puerto y `secure` desde la config de Gmail.
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  globalForMailer.transporter = transporter;
  return transporter;
}

/** El mensaje del visitante se interpola en el HTML del correo: no es confiable. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
