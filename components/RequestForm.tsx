"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { buildMailtoUrl } from "@/lib/request";
import { SERVICE_OPTIONS } from "@/lib/site";
import {
  MAX_IMAGE_FILES,
  MAX_IMAGE_SIZE_MB,
  validateImageFiles,
} from "@/lib/upload";

type Status = { type: "success" | "error"; message: string } | null;

type Props = {
  ownerEmail: string;
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function RequestForm({ ownerEmail }: Props) {
  const [status, setStatus] = useState<Status>(null);
  const [submitting, setSubmitting] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function setFieldValidity(el: HTMLElement, valid: boolean) {
    el.classList.toggle("is-invalid", !valid);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    e.target.value = "";

    if (selected.length === 0) return;

    setAttachments((current) => {
      const merged = [...current, ...selected].slice(0, MAX_IMAGE_FILES);
      const error = validateImageFiles(merged);
      if (error) {
        setStatus({ type: "error", message: error });
        return current;
      }
      setStatus(null);
      return merged;
    });
  }

  function removeAttachment(index: number) {
    setAttachments((current) => current.filter((_, i) => i !== index));
    setStatus(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    const form = e.currentTarget;
    const fields = form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input:not([type=file]), select, textarea");

    let valid = true;
    fields.forEach((field) => {
      if (field.type === "hidden") return;
      const ok = field.checkValidity();
      setFieldValidity(field, ok);
      if (!ok) valid = false;
    });

    const fileError = validateImageFiles(attachments);
    if (fileError) {
      setStatus({ type: "error", message: fileError });
      return;
    }

    if (!valid) {
      setStatus({
        type: "error",
        message: "Please check the highlighted fields and try again.",
      });
      return;
    }

    const formData = new FormData(form);
    attachments.forEach((file) => formData.append("attachment", file));

    setSubmitting(true);

    try {
      const res = await fetch("/api/request", {
        method: "POST",
        body: formData,
      });

      const result = (await res.json()) as {
        success?: boolean;
        useMailto?: boolean;
        ownerEmail?: string;
        error?: string;
      };

      if (result.useMailto) {
        window.location.href = buildMailtoUrl(
          {
            name: String(formData.get("name")),
            phone: String(formData.get("phone")),
            email: String(formData.get("email")),
            zipcode: String(formData.get("zipcode") || ""),
            service: String(formData.get("service") || ""),
            message: String(formData.get("message")),
          },
          result.ownerEmail ?? ownerEmail,
          false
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
      setAttachments([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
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
    <form
      className="request-form"
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      noValidate
    >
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
            Phone/Message <span aria-hidden="true">*</span>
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
          <label htmlFor="zipcode">Zip code</label>
          <input
            type="text"
            id="zipcode"
            name="zipcode"
            autoComplete="postal-code"
            placeholder="94901"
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

      <div className="field">
        <label htmlFor="attachments">Photos (optional)</label>
        <p className="field-hint">
          Up to {MAX_IMAGE_FILES} images, {MAX_IMAGE_SIZE_MB} MB each — JPEG, PNG,
          or WebP.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          id="attachments"
          name="attachment"
          accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif"
          multiple
          className="file-input"
          disabled={attachments.length >= MAX_IMAGE_FILES}
          onChange={handleFileChange}
        />
        {attachments.length > 0 && (
          <ul className="attachment-list" aria-label="Selected photos">
            {attachments.map((file, index) => (
              <li key={`${file.name}-${file.size}-${index}`}>
                <span className="attachment-name">{file.name}</span>
                <span className="attachment-size">{formatFileSize(file.size)}</span>
                <button
                  type="button"
                  className="attachment-remove"
                  onClick={() => removeAttachment(index)}
                  aria-label={`Remove ${file.name}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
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
