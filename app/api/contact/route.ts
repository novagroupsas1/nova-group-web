import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ContactSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ ok: false, errors: parsed.error.flatten() }, { status: 400 });
    }

    if (parsed.data.company && parsed.data.company.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      return NextResponse.json(
        { ok: false, error: "Faltan envs: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, service, message } = parsed.data;

    await resend.emails.send({
      from,
      to,
      subject: `Nuevo lead: ${name}${service ? ` (${service})` : ""}`,
      replyTo: email,
      text: [
        `Nombre: ${name}`,
        `Email: ${email}`,
        `Servicio: ${service ?? "No especificado"}`,
        "",
        "Mensaje:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
