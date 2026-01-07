import { useState, useEffect } from "react";

function App() {
  // Almacenamiento de productos del servidor
  const [productos, setProductos] = useState([]);

  // Buscador de productos al puerto inicial
  useEffect(() => {
    fetch("http://localhost:3000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((error) => console.error("Error al obtener productos:", error));
  }, []);

  // Renderizado de la lista de productos
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Tienda de Componentes</h1>
      <div style={{display: "flex", gap: "20px"}}>{productos.map(p => (<div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px"}}>
      <h3>{p.name}</h3>
      <p>Precio: ${p.price}</p>
      <p>Stock: {p.stock}</p>
      <button style={{ padding: "5px 10px", cursor: "pointer" }}>Comprar</button>
      </div>))}</div>
    </div>
  );
}

export default App;