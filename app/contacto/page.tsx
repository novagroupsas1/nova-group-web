import { Suspense } from "react";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <h1 className="h1" style={{ fontSize: 36 }}>Contacto</h1>
      <p className="p">Cuéntanos qué necesitas. Respuesta en 24 horas hábiles.</p>

      <Suspense fallback={<div className="small" style={{ marginTop: 14 }}>Cargando formulario…</div>}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
