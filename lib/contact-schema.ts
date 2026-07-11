export type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const MESSAGE_MIN_LENGTH = 10;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getErrors(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "Este campo es requerido";
  if (!values.lastName.trim()) errors.lastName = "Este campo es requerido";

  if (!values.email.trim()) {
    errors.email = "Este campo es requerido";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Ingresa un correo electrónico válido";
  }

  if (!values.message.trim()) {
    errors.message = "Este campo es requerido";
  } else if (values.message.trim().length <= MESSAGE_MIN_LENGTH) {
    errors.message = `El mensaje debe tener más de ${MESSAGE_MIN_LENGTH} caracteres`;
  }

  return errors;
}

/**
 * El endpoint recibe JSON arbitrario: cualquiera puede llamarlo sin pasar por el
 * formulario. Comprueba la forma antes de dejar que `getErrors` asuma strings.
 */
export function parseContactPayload(data: unknown): FormValues | null {
  if (typeof data !== "object" || data === null) return null;

  const payload = data as Record<string, unknown>;
  const fields: (keyof FormValues)[] = ["firstName", "lastName", "email", "message"];

  if (!fields.every((field) => typeof payload[field] === "string")) return null;

  return {
    firstName: payload.firstName as string,
    lastName: payload.lastName as string,
    email: payload.email as string,
    message: payload.message as string,
  };
}
