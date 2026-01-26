import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const { name, email, service, message } = await req.json();

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ ok: false, error: "Missing RESEND_API_KEY" }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const to = process.env.CONTACT_TO_EMAIL!;
    const from = process.env.CONTACT_FROM_EMAIL!;

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Nuevo lead: ${name}${service ? ` (${service})` : ""}`,
      text: `Nombre: ${name}\nEmail: ${email}\nServicio: ${service ?? ""}\n\n${message}`,
    });

    // 👇 si Resend devuelve error, lo mostramos
    if (result.error) {
      return NextResponse.json(
        { ok: false, resendError: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: result.data?.id });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message ?? "Unknown error" }, { status: 500 });
  }
}
