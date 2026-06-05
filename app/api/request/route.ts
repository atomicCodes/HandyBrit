import { NextResponse } from "next/server";
import { OWNER_EMAIL } from "@/lib/site";
import { sendViaWeb3Forms, type JobRequestPayload } from "@/lib/request";

function isValidPayload(body: unknown): body is JobRequestPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.length >= 2 &&
    typeof b.phone === "string" &&
    b.phone.length >= 1 &&
    typeof b.email === "string" &&
    b.email.includes("@") &&
    typeof b.message === "string" &&
    b.message.length >= 10
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Please check the form fields and try again." },
      { status: 400 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return NextResponse.json(
      {
        useMailto: true,
        ownerEmail: OWNER_EMAIL,
      },
      { status: 200 }
    );
  }

  try {
    await sendViaWeb3Forms(body, accessKey);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not send your request.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
