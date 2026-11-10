"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { submitInquiry, type InquiryField, type InquiryState } from "../contact/actions";
import { budgetOptions } from "../lib/inquiry";
import { formServiceOptions } from "../lib/services";

const initialState: InquiryState = { status: "idle" };

const fieldOrder: InquiryField[] = ["name", "email", "phone", "service", "message", "budget"];

export default function InquiryForm({
  tone = "light",
  defaultService = "",
}: {
  tone?: "light" | "dark";
  defaultService?: string;
}) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const dark = tone === "dark";

  // After a submission, move focus to the first invalid field, or to the
  // status message so screen-reader users hear the result.
  useEffect(() => {
    if (!state.submissionId) return;
    const firstInvalid = fieldOrder.find((f) => state.fieldErrors?.[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    } else {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={`rounded-2xl border p-8 outline-none md:p-10 ${dark ? "border-white/15" : "border-line bg-white"}`}
      >
        <CircleCheck aria-hidden className={`size-8 ${dark ? "text-brand" : "text-ink"}`} />
        <h3 className="mt-5 text-2xl font-semibold">Message sent.</h3>
        <p className={`mt-3 max-w-md leading-relaxed ${dark ? "text-white/70" : "text-grey-strong"}`}>
          {state.message ?? "Thanks, your message is in our inbox and we'll be in touch by email."}
        </p>
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};

  const label = `block text-sm font-medium ${dark ? "text-white" : "text-ink"}`;
  const hint = `font-normal ${dark ? "text-white/50" : "text-grey"}`;
  const control = (invalid: boolean) =>
    `mt-2 block w-full rounded-xl border px-4 py-3 text-base outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
      dark
        ? `bg-white/[0.04] text-white placeholder:text-white/35 ${invalid ? "border-red-300" : "border-white/20 hover:border-white/40 focus:border-brand"}`
        : `bg-white text-ink placeholder:text-grey ${invalid ? "border-danger" : "border-line hover:border-ink/40 focus:border-ink"}`
    }`;
  const errorText = `mt-2 flex items-start gap-1.5 text-sm ${dark ? "text-red-300" : "text-danger"}`;

  const describedBy = (field: InquiryField) => (errors[field] ? `${field}-error` : undefined);
  const fieldError = (field: InquiryField) =>
    errors[field] ? (
      <p id={`${field}-error`} className={errorText}>
        <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-6" aria-describedby="form-status">
      {/* Re-mount fields per submission so returned values repopulate them. */}
      <div key={state.submissionId ?? 0} className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name</label>
          <input
            id="name" name="name" type="text" autoComplete="name" required maxLength={100}
            defaultValue={values.name}
            aria-invalid={!!errors.name} aria-describedby={describedBy("name")}
            className={control(!!errors.name)}
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor="email" className={label}>Email address</label>
          <input
            id="email" name="email" type="email" autoComplete="email" required maxLength={200}
            defaultValue={values.email}
            aria-invalid={!!errors.email} aria-describedby={describedBy("email")}
            className={control(!!errors.email)}
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor="phone" className={label}>
            Phone number <span className={hint}>(optional)</span>
          </label>
          <input
            id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={25}
            defaultValue={values.phone}
            aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")}
            className={control(!!errors.phone)}
          />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor="service" className={label}>Service required</label>
          <div className="relative">
            <select
              id="service" name="service" required
              defaultValue={values.service ?? defaultService}
              aria-invalid={!!errors.service} aria-describedby={describedBy("service")}
              className={`${control(!!errors.service)} appearance-none pr-11`}
            >
              <option value="" disabled>Choose a service</option>
              {formServiceOptions.map((s) => (
                <option key={s} value={s} className="text-ink">{s}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className={`pointer-events-none absolute right-4 bottom-3.5 size-4 ${dark ? "text-white/60" : "text-grey"}`} />
          </div>
          {fieldError("service")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Project description</label>
          <textarea
            id="message" name="message" rows={5} required minLength={20} maxLength={5000}
            defaultValue={values.message}
            placeholder="What are you planning, and what would you like it to achieve?"
            aria-invalid={!!errors.message} aria-describedby={describedBy("message")}
            className={`${control(!!errors.message)} resize-y`}
          />
          {fieldError("message")}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={label}>
            Budget range <span className={hint}>(optional)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {budgetOptions.map((b) => (
              <label key={b} className="cursor-pointer">
                <input type="radio" name="budget" value={b} defaultChecked={values.budget === b} className="peer sr-only" />
                <span
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
                    dark
                      ? "border-white/20 text-white/80 peer-checked:border-brand-strong peer-checked:bg-brand-strong peer-checked:text-white peer-focus-visible:outline-brand"
                      : "border-line bg-white text-grey-strong peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-ink"
                  }`}
                >
                  {b}
                </span>
              </label>
            ))}
          </div>
          {fieldError("budget")}
        </fieldset>
      </div>

      {/* Spam traps: a field people never see, and the time the form was opened. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input
        type="hidden"
        name="started_at"
        ref={(el) => {
          if (el && !el.value) el.value = String(Date.now());
        }}
      />

      <div
        id="form-status"
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className="outline-none"
      >
        {state.status === "error" && state.message && (
          <p className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${dark ? "border-red-300/40 text-red-200" : "border-danger/30 bg-danger/5 text-danger"}`}>
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            {state.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-strong px-7 whitespace-nowrap text-[15px] font-semibold text-white transition-colors hover:bg-brand-stronger disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
              Sending…
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className={`text-sm ${dark ? "text-white/50" : "text-grey"}`}>
          We only use your details to reply to this inquiry.
        </p>
      </div>
    </form>
  );
}
