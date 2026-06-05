import { validateImageFiles } from "@/lib/upload";

export type JobRequestPayload = {
  name: string;
  phone: string;
  email: string;
  zipcode?: string;
  service?: string;
  message: string;
};

export function parseJobRequestForm(formData: FormData): {
  payload: JobRequestPayload;
  files: File[];
} {
  const files = formData
    .getAll("attachment")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  return {
    payload: {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      zipcode: String(formData.get("zipcode") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    },
    files,
  };
}

export function validateJobRequest(
  payload: JobRequestPayload,
  files: File[]
): string | null {
  if (payload.name.length < 2) return "Please enter your name.";
  if (!payload.phone) return "Please enter a phone number or message.";
  if (!payload.email.includes("@")) return "Please enter a valid email.";
  if (payload.message.length < 10) {
    return "Please describe the job in a bit more detail.";
  }

  return validateImageFiles(files);
}

export function buildMailtoUrl(
  payload: JobRequestPayload,
  ownerEmail: string,
  hasAttachments: boolean
): string {
  const subject = encodeURIComponent("New job request — Handy Brit");
  const attachmentNote = hasAttachments
    ? "\n\n(Note: photos could not be attached here — please reply with images if needed.)"
    : "";
  const body = encodeURIComponent(
    [
      `Name: ${payload.name}`,
      `Phone/Message: ${payload.phone}`,
      `Email: ${payload.email}`,
      `Zip code: ${payload.zipcode || "—"}`,
      `Service: ${payload.service || "—"}`,
      "",
      payload.message,
      attachmentNote,
    ].join("\n")
  );

  return `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
}

export async function sendViaWeb3Forms(
  payload: JobRequestPayload,
  accessKey: string,
  files: File[] = []
): Promise<void> {
  const outbound = new FormData();
  outbound.append("access_key", accessKey);
  outbound.append("subject", "New job request — Handy Brit");
  outbound.append("from_name", "Handy Brit Website");
  outbound.append("name", payload.name);
  outbound.append("email", payload.email);
  outbound.append("phone", payload.phone);
  outbound.append("zipcode", payload.zipcode || "Not provided");
  outbound.append("service", payload.service || "Not specified");
  outbound.append("message", payload.message);

  for (const file of files) {
    outbound.append("attachment", file);
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: outbound,
  });

  const data = (await res.json()) as { success?: boolean; message?: string };

  if (!res.ok || !data.success) {
    throw new Error(data.message ?? "Could not send your request.");
  }
}
