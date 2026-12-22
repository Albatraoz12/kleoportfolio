"use server";

import { CONTACT_EMAIL, MAX_LENGTH } from "@/app/contact/config";

export type Field = keyof typeof MAX_LENGTH;

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<Field, string>>;
  values?: Record<Field, string>;
};

const LABELS: Record<Field, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  message: "Message",
};

const SUCCESS: FormState = {
  status: "success",
  message: "Thank you! Your message has been sent.",
};

export async function sendMessage(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  // Honeypot: the field is hidden, so only bots fill it in
  if (formData.get("company")) return SUCCESS;

  const read = (field: Field) => String(formData.get(field) ?? "").trim();
  const values: Record<Field, string> = {
    firstName: read("firstName"),
    lastName: read("lastName"),
    email: read("email"),
    message: read("message"),
  };

  const errors: Partial<Record<Field, string>> = {};
  for (const field of Object.keys(MAX_LENGTH) as Field[]) {
    if (!values[field]) {
      errors[field] = `${LABELS[field]} is required.`;
    } else if (values[field].length > MAX_LENGTH[field]) {
      errors[field] = `${LABELS[field]} is too long.`;
    }
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the fields above.",
      errors,
      values,
    };
  }

  const failure: FormState = {
    status: "error",
    message: `Your message could not be sent. Please email ${CONTACT_EMAIL} instead.`,
    values,
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return failure;
  }

  const name = `${values.firstName} ${values.lastName}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Resend's test sender only delivers to the account owner's own address
        from: "Portfolio <onboarding@resend.dev>",
        to: CONTACT_EMAIL,
        reply_to: values.email,
        subject: `Portfolio message from ${name}`,
        text: `From: ${name} <${values.email}>\n\n${values.message}`,
      }),
    });
    if (!response.ok) {
      console.error(
        "Contact form: Resend failed",
        response.status,
        await response.text(),
      );
      return failure;
    }
  } catch (error) {
    console.error("Contact form: Resend request failed", error);
    return failure;
  }

  return SUCCESS;
}
