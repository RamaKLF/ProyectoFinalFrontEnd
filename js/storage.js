let claveCarrito = "deltaGamesCarrito";

export function configurarStorage(clave) {
  if (clave) claveCarrito = clave;
}

export function leer(clave, porDefecto = null) {
  try {
    const crudo = localStorage.getItem(clave);
    return crudo === null ? porDefecto : JSON.parse(crudo);
  } catch (error) {
    return porDefecto;
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    return false;
  }
}

export function borrar(clave) {
  try {
    localStorage.removeItem(clave);
    return true;
  } catch (error) {
    return false;
  }
}

function esItemValido(item) {
  return (
    item &&
    typeof item.id === "string" &&
    typeof item.titulo === "string" &&
    Number.isFinite(item.precio) &&
    Number.isInteger(item.cantidad) &&
    item.cantidad >= 1
  );
}

export function cargarCarrito() {
  const datos = leer(claveCarrito, []);
  return Array.isArray(datos) ? datos.filter(esItemValido) : [];
}

export function guardarCarrito(carrito) {
  return guardar(claveCarrito, carrito);
}

export function vaciarStorage() {
  return borrar(claveCarrito);
}
