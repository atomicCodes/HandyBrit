export type JobRequestPayload = {
  name: string;
  phone: string;
  email: string;
  postcode?: string;
  service?: string;
  message: string;
};

export function buildMailtoUrl(
  payload: JobRequestPayload,
  ownerEmail: string
): string {
  const subject = encodeURIComponent("New job request — Handy Brit");
  const body = encodeURIComponent(
    [
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      `Postcode: ${payload.postcode || "—"}`,
      `Service: ${payload.service || "—"}`,
      "",
      payload.message,
    ].join("\n")
  );

  return `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
}

export async function sendViaWeb3Forms(
  payload: JobRequestPayload,
  accessKey: string
): Promise<void> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: "New job request — Handy Brit",
      from_name: "Handy Brit Website",
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      postcode: payload.postcode || "Not provided",
      service: payload.service || "Not specified",
      message: payload.message,
    }),
  });

  const data = (await res.json()) as { success?: boolean; message?: string };

  if (!res.ok || !data.success) {
    throw new Error(data.message ?? "Could not send your request.");
  }
}
