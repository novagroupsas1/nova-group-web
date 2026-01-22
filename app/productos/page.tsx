export default function ProductosPage() {
  return (
    <div className="container">
      <h1 className="h1" style={{ fontSize: 36 }}>
        Productos
      </h1>

      <p className="p">
        Aquí mostraremos productos digitales propios, soluciones empaquetadas
        o servicios recurrentes.
      </p>

      <div className="grid grid-3">
        <div className="card">
          <div style={{ fontWeight: 950 }}>Producto 1</div>
          <p className="p">Descripción breve del producto.</p>
        </div>

        <div className="card">
          <div style={{ fontWeight: 950 }}>Producto 2</div>
          <p className="p">Descripción breve del producto.</p>
        </div>

        <div className="card">
          <div style={{ fontWeight: 950 }}>Producto 3</div>
          <p className="p">Descripción breve del producto.</p>
        </div>
      </div>
    </div>
  );
}
