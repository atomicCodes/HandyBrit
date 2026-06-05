"use client";

import { useState, type FormEvent } from "react";
import { buildMailtoUrl, type JobRequestPayload } from "@/lib/request";
import { SERVICE_OPTIONS } from "@/lib/site";

type Status = { type: "success" | "error"; message: string } | null;

type Props = {
  ownerEmail: string;
};

export function RequestForm({ ownerEmail }: Props) {
  const [status, setStatus] = useState<Status>(null);
  const [submitting, setSubmitting] = useState(false);

  function setFieldValidity(el: HTMLElement, valid: boolean) {
    el.classList.toggle("is-invalid", !valid);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    const form = e.currentTarget;
    const fields = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      "input, select, textarea"
    );

    let valid = true;
    fields.forEach((field) => {
      if (field.type === "hidden") return;
      const ok = field.checkValidity();
      setFieldValidity(field, ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      setStatus({
        type: "error",
        message: "Please check the highlighted fields and try again.",
      });
      return;
    }

    const data = new FormData(form);
    const payload: JobRequestPayload = {
      name: String(data.get("name")),
      phone: String(data.get("phone")),
      email: String(data.get("email")),
      postcode: String(data.get("postcode") || ""),
      service: String(data.get("service") || ""),
      message: String(data.get("message")),
    };

    setSubmitting(true);

    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as {
        success?: boolean;
        useMailto?: boolean;
        ownerEmail?: string;
        error?: string;
      };

      if (result.useMailto) {
        window.location.href = buildMailtoUrl(
          payload,
          result.ownerEmail ?? ownerEmail
        );
        setStatus({
          type: "success",
          message:
            "Your email app should open with the request ready to send. If it didn't open, email us directly.",
        });
        return;
      }

      if (!res.ok) {
        throw new Error(result.error);
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thanks — your request was sent. We'll be in touch soon.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please call or email us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} noValidate>
      {status && (
        <div
          className={`form-status is-${status.type}`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </div>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor="name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Jane Smith"
            onInput={(e) =>
              setFieldValidity(e.currentTarget, e.currentTarget.checkValidity())
            }
          />
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            required
            placeholder="07xxx xxxxxx"
            onInput={(e) =>
              setFieldValidity(e.currentTarget, e.currentTarget.checkValidity())
            }
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          onInput={(e) =>
            setFieldValidity(e.currentTarget, e.currentTarget.checkValidity())
          }
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="postcode">Postcode</label>
          <input
            type="text"
            id="postcode"
            name="postcode"
            autoComplete="postal-code"
            placeholder="SW1A 1AA"
          />
        </div>
        <div className="field">
          <label htmlFor="service">Service needed</label>
          <select id="service" name="service" defaultValue="">
            <option value="">Choose one…</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">
          Describe the job <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="What needs doing? Any access notes or preferred times?"
          onInput={(e) =>
            setFieldValidity(e.currentTarget, e.currentTarget.checkValidity())
          }
        />
      </div>

      <button
        className="btn btn-primary btn-full"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Sending…" : "Send request"}
      </button>
      <p className="form-note">
        By submitting, you agree we may contact you about this enquiry.
      </p>
    </form>
  );
}
