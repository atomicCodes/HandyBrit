import { NextResponse } from "next/server";
import { OWNER_EMAIL } from "@/lib/site";
import {
  parseJobRequestForm,
  sendViaWeb3Forms,
  validateJobRequest,
} from "@/lib/request";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json(
      { error: "Invalid request format." },
      { status: 400 }
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Could not read form data." }, { status: 400 });
  }

  const { payload, files } = parseJobRequestForm(formData);
  const validationError = validateJobRequest(payload, files);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const hasAttachments = files.length > 0;

  if (!accessKey) {
    if (hasAttachments) {
      return NextResponse.json(
        {
          error: `Photo uploads need email delivery to be configured. Please email ${OWNER_EMAIL} with your images, or submit without attachments.`,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        useMailto: true,
        ownerEmail: OWNER_EMAIL,
      },
      { status: 200 }
    );
  }

  try {
    await sendViaWeb3Forms(payload, accessKey, files);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not send your request.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
