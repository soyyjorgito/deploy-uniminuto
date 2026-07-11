"use client";

import { useEffect, useState } from "react";

import { getErrors, type FormValues } from "@/lib/contact-schema";
import Toast, { type ToastVariant } from "@/components/ui/Toast";

const INITIAL_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

type Status = "idle" | "sending" | "success" | "error";

function fieldClassName(hasError: boolean) {
  return `w-full rounded-lg border px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${
    hasError
      ? "border-red-500 focus:border-red-500"
      : "border-neutral-200 focus:border-brand-green-dark"
  }`;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState<{ variant: ToastVariant; message: string } | null>(null);

  const errors = getErrors(values);
  const isValid = Object.keys(errors).length === 0;

  useEffect(() => {
    if (!toast) return;
    const timeoutId = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (status !== "idle") setStatus("idle");
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid || status === "sending") return;

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setToast({
          variant: "error",
          message: data?.error ?? "No pudimos enviar tu mensaje. Intenta de nuevo.",
        });
        setStatus("error");
        return;
      }

      setValues(INITIAL_VALUES);
      setTouched({});
      setStatus("success");
      setToast({
        variant: "success",
        message: "¡Gracias! Recibimos tu mensaje y te responderemos pronto.",
      });
    } catch {
      setToast({
        variant: "error",
        message: "No pudimos conectar con el servidor. Revisa tu conexión.",
      });
      setStatus("error");
    }
  }

  function errorId(name: keyof FormValues) {
    return `${name}-error`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-[0_2px_16px_rgba(0,0,0,0.08)]"
    >
      <h3 className="text-lg font-bold text-neutral-900">Envíanos un correo</h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="sr-only">
            Nombre
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Nombre"
            value={values.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={touched.firstName && !!errors.firstName}
            aria-describedby={touched.firstName && errors.firstName ? errorId("firstName") : undefined}
            className={fieldClassName(!!(touched.firstName && errors.firstName))}
          />
          {touched.firstName && errors.firstName && (
            <p id={errorId("firstName")} className="mt-1 text-xs text-red-600">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className="sr-only">
            Apellidos
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Apellidos"
            value={values.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={touched.lastName && !!errors.lastName}
            aria-describedby={touched.lastName && errors.lastName ? errorId("lastName") : undefined}
            className={fieldClassName(!!(touched.lastName && errors.lastName))}
          />
          {touched.lastName && errors.lastName && (
            <p id={errorId("lastName")} className="mt-1 text-xs text-red-600">
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="sr-only">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Correo electrónico"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={touched.email && errors.email ? errorId("email") : undefined}
          className={fieldClassName(!!(touched.email && errors.email))}
        />
        {touched.email && errors.email && (
          <p id={errorId("email")} className="mt-1 text-xs text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="sr-only">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Mensaje"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          rows={5}
          aria-invalid={touched.message && !!errors.message}
          aria-describedby={touched.message && errors.message ? errorId("message") : undefined}
          className={`${fieldClassName(!!(touched.message && errors.message))} resize-none`}
        />
        {touched.message && errors.message && (
          <p id={errorId("message")} className="mt-1 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: invisible para humanos, irresistible para bots. */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={!isValid || status === "sending"}
        title={!isValid ? "Completa todos los campos requeridos para enviar el correo" : undefined}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-green-dark px-8 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:opacity-40"
      >
        {status === "sending" ? "ENVIANDO…" : "ENVIAR"}
      </button>

      {toast && (
        <Toast
          variant={toast.variant}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </form>
  );
}
