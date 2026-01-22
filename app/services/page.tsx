import { services } from "@/content/services";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage() {
  return (
    <div className="container">
      <h1 className="h1" style={{ fontSize: 36 }}>Servicios</h1>
      <p className="p">Soluciones digitales para construir, optimizar y automatizar tu negocio.</p>

      <div className="grid grid-3">
        {services.map((s) => (
          <ServiceCard key={s.slug} s={s} />
        ))}
      </div>
    </div>
  );
}
