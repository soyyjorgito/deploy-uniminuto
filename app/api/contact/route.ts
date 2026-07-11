import { NextResponse } from "next/server";

import { getErrors, parseContactPayload } from "@/lib/contact-schema";
import { escapeHtml, getTransporter } from "@/lib/mailer";
import { siteConfig } from "@/lib/site-config";

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

// En memoria: el límite es por instancia, no global. Frena el abuso trivial;
// si hace falta algo serio, el reemplazo es un store externo (Upstash/Redis).
const globalForRateLimit = globalThis as typeof globalThis & {
  contactHits?: Map<string, number[]>;
};
const hits = (globalForRateLimit.contactHits ??= new Map<string, number[]>());

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de la petición inválido." }, { status: 400 });
  }

  // Honeypot: los bots rellenan todos los campos, un humano nunca ve este input.
  // Responder 200 evita darle al bot la señal de que fue detectado.
  const company = (body as Record<string, unknown>)?.company;
  if (typeof company === "string" && company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const values = parseContactPayload(body);
  if (!values) {
    return NextResponse.json({ error: "Faltan campos del formulario." }, { status: 400 });
  }

  const fields = getErrors(values);
  if (Object.keys(fields).length > 0) {
    return NextResponse.json(
      { error: "Revisa los campos del formulario.", fields },
      { status: 400 },
    );
  }

  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Demasiados envíos. Intenta de nuevo en unos minutos." },
      { status: 429 },
    );
  }

  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  try {
    // Gmail reescribe `from` con la cuenta autenticada; el visitante va en `replyTo`.
    await getTransporter().sendMail({
      from: `"CARVILDC Web" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO ?? siteConfig.email,
      replyTo: email,
      subject: `Nuevo mensaje de contacto — ${firstName} ${lastName}`,
      text: [
        `Nombre: ${firstName} ${lastName}`,
        `Correo: ${email}`,
        "",
        "Mensaje:",
        message,
      ].join("\n"),
      html: [
        "<h2>Nuevo mensaje de contacto</h2>",
        `<p><strong>Nombre:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>`,
        `<p><strong>Correo:</strong> ${escapeHtml(email)}</p>`,
        "<p><strong>Mensaje:</strong></p>",
        `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      ].join(""),
    });
  } catch (error) {
    // Los errores de SMTP revelan host y usuario autenticado: no salen al navegador.
    console.error("Error al enviar el correo de contacto:", error);
    return NextResponse.json(
      { error: "No pudimos enviar tu mensaje. Intenta de nuevo más tarde." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
