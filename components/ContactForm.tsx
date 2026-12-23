"use client";

import { useActionState } from "react";
import { sendMessage, type Field, type FormState } from "@/app/contact/actions";
import { MAX_LENGTH } from "@/app/contact/config";

const INITIAL_STATE: FormState = { status: "idle", message: "" };

const INPUT_CLASS =
  "w-full border-0 border-b border-ink bg-transparent py-2 text-base rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const ContactForm = () => {
  const [state, formAction, pending] = useActionState(
    sendMessage,
    INITIAL_STATE,
  );

  const fieldProps = (name: Field) => ({
    id: name,
    name,
    required: true,
    maxLength: MAX_LENGTH[name],
    // React resets the form after an action, so hand the typed values back
    defaultValue: state.values?.[name],
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
    className: INPUT_CLASS,
  });

  const label = (name: Field, text: string) => (
    <label htmlFor={name} className="text-base">
      {text} <span className="text-sm opacity-80">(required)</span>
    </label>
  );

  const error = (name: Field) =>
    state.errors?.[name] ? (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
        {state.errors[name]}
      </p>
    ) : null;

  return (
    <form action={formAction} className="flex w-full max-w-[560px] flex-col gap-4">
      <fieldset>
        <legend className="mb-2 text-lg">Name</legend>
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
          <div>
            {label("firstName", "First name")}
            <input type="text" autoComplete="given-name" {...fieldProps("firstName")} />
            {error("firstName")}
          </div>
          <div>
            {label("lastName", "Last name")}
            <input type="text" autoComplete="family-name" {...fieldProps("lastName")} />
            {error("lastName")}
          </div>
        </div>
      </fieldset>

      <div>
        {label("email", "Email")}
        <input type="email" autoComplete="email" {...fieldProps("email")} />
        {error("email")}
      </div>

      <div>
        {label("message", "Message")}
        <textarea rows={3} {...fieldProps("message")} />
        {error("message")}
      </div>

      {/* Honeypot against spam bots */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 self-center bg-ink px-6 py-3 text-base font-medium text-cream transition-opacity hover:opacity-80 disabled:opacity-60 cursor-pointer disabled:cursor-wait"
      >
        {pending ? "Sending…" : "Submit"}
      </button>

      <p aria-live="polite" className="text-center text-base">
        {pending ? "" : state.message}
      </p>
    </form>
  );
};

export default ContactForm;
