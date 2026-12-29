"use client";

import { useId, useState, type FormEvent } from "react";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import { contactFieldForName, fieldErrorsFrom, formErrorMessage, type FormFieldErrors } from "@/app/lib/form-validation";
import type { ContactSectionData } from "../types";

type FieldConfig = NonNullable<ContactSectionData["formFields"]>[number];

const DEFAULT_FIELDS: FieldConfig[] = [
  { label: "Name*", type: "text" },
  { label: "Company", type: "text" },
  { label: "Phone*", type: "tel" },
  { label: "Email*", type: "email" },
];

const AUTOCOMPLETE: Record<string, string> = {
  name: "name",
  company: "organization",
  phone: "tel",
  email: "email",
};

// "Company*" -> { name: "company", label: "Company", required: false }.
// Company is always optional, whatever the page data says; name, email and phone
// are always required. Other fields are required when their label ends in "*".
// The label keeps no "*": the form shows a red RequiredMark instead.
function describeField({ label, type }: FieldConfig) {
  const text = withoutStar(label).trim();
  const name = text.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || type;
  const contactField = contactFieldForName(name);
  const required = contactField ? contactField !== "company" : /\*\s*$/.test(label);
  return { name, type, contactField, required, label: text };
}

// Floating error: positioned just below the field, inside the gap to the next row,
// so showing it never moves the rest of the form. Same look as the shared
// FieldError `floating` mode (a <span> here because it sits inside a <label>).
// Needs a `relative` field wrapper and a gap of at least 20px (mt-5 / gap-y-5) below it.
const errorCls = "absolute inset-x-0 top-full block pt-1 text-xs leading-4 text-red-700";

export default function CablingContactForm({ data }: { data: ContactSectionData }) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [message, setMessage] = useState("");

  const fields = (data.formFields ?? DEFAULT_FIELDS).map(describeField);

  const clearError = (key: string) => {
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));
    setMessage("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      // On success the shared helper sends the visitor to /thank-you.
      await submitFormElement(event.currentTarget, {
        category: "service_enquiry",
        formKey: "cabling_enquiry",
      });
    } catch (cause) {
      const next = fieldErrorsFrom(cause);
      setErrors(next);
      setMessage(
        Object.keys(next).length
          ? ""
          : formErrorMessage(cause, `Sorry, your request did not send. Please try again, or call ${data.phone}.`),
      );
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form className="mt-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        {fields.map((field) => {
          const errorKey = field.contactField ?? field.name;
          const error = errors[errorKey];
          const inputId = `${id}-${field.name}`;
          return (
            <label key={field.name} htmlFor={inputId} className="relative block text-[16px] leading-6 text-paragraph">
              {field.label}
              {field.required && <RequiredMark />}
              <input
                id={inputId}
                name={field.name}
                type={field.type}
                required={field.required}
                autoComplete={field.contactField ? AUTOCOMPLETE[field.contactField] : undefined}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
                onInput={inputFilterFor(field.name, field.type)}
                onChange={() => clearError(errorKey)}
                className="mt-2 h-12 w-full rounded-xl border border-[#D3D3D3] bg-[#F8F9FB] px-3 text-[16px] outline-none focus:border-primary"
              />
              {error && <span id={`${inputId}-error`} role="alert" className={errorCls}>{error}</span>}
            </label>
          );
        })}
      </div>
      <label htmlFor={`${id}-message`} className="mt-5 block text-[16px] leading-6 text-paragraph">
        {data.messageLabel}
        <textarea
          id={`${id}-message`}
          name="message"
          placeholder={data.messagePlaceholder}
          rows={3}
          maxLength={5000}
          className={`mt-2 h-[76px] ${data.tallMessageOnPhones ? "max-sm:h-[calc(3lh+26px)] " : ""}w-full resize-none rounded-xl border border-[#D3D3D3] bg-[#F8F9FB] p-3 text-[16px] outline-none focus:border-primary`}
        />
      </label>
      <RecaptchaCheckbox className="mt-5" />
      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="mt-6 flex h-[52px] w-full items-center justify-center rounded-2xl bg-primary text-[18px] leading-none text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sending ? <SendingText /> : data.submitText}
      </button>
      {message && <p role="alert" className="mt-3 text-[14px] leading-5 text-red-700">{message}</p>}
    </form>
  );
}
