const productos = [
  { id: 1001, nombre: "GameBoy Classic", categoria: "Consola", anio: 1989, estado: "Restaurado", precio: 95000, emoji:"🎮" },
  { id: 1002, nombre: "Vinilo Rock 80s", categoria: "Vinilo", anio: 1984, estado: "Colección", precio: 28000, emoji:"💿" },
  { id: 1003, nombre: "Cámara Analógica", categoria: "Cámara", anio: 1978, estado: "Usado", precio: 62000, emoji:"📷" },
  { id: 1004, nombre: "Cartucho Retro", categoria: "Videojuego", anio: 1992, estado: "Colección", precio: 41000, emoji:"🕹️" },
  { id: 1005, nombre: "Walkman Vintage", categoria: "Tecnología", anio: 1986, estado: "Restaurado", precio: 73000, emoji:"📼" },
  { id: 1006, nombre: "Figura Coleccionable", categoria: "Juguete", anio: 1999, estado: "Nuevo", precio: 36000, emoji:"🤖" }
];

const grid = document.getElementById("productGrid");

productos.forEach(p => {
  const card = document.createElement("article");
  card.className = "product";
  card.innerHTML = `
    <div class="emoji">${p.emoji}</div>
    <span class="badge">${p.categoria} · ${p.estado}</span>
    <h3>${p.nombre}</h3>
    <p>Año de origen: ${p.anio}</p>
    <p>ID producto: ${p.id}</p>
    <p class="price">$${p.precio.toLocaleString("es-AR")}</p>
  `;
  grid.appendChild(card);
});
