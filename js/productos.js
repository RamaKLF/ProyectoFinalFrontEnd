const SETTINGS_POR_DEFECTO = {
  tienda: { nombre: "Delta Games" },
  moneda: { locale: "es-AR", simbolo: "$" },
  carrito: { claveStorage: "deltaGamesCarrito", cantidadMaxima: 99 },
  formulario: { endpoint: "", minimoNombre: 2, minimoMensaje: 10 },
  ui: { duracionToast: 2600 },
  mensajes: {
    productoAgregado: "{titulo} se agregó al carrito.",
    cargandoProductos: "Cargando juegos...",
    errorProductos: "No se pudieron cargar los juegos.",
    carritoVacio: "El carrito está vacío. Agregá al menos un juego.",
    compraExitosa: "Compra simulada con éxito: {cantidad} {unidad} por {total}.",
    errorNombre: "Ingresá tu nombre (mínimo {minimo} caracteres).",
    errorEmailVacio: "Ingresá tu correo electrónico.",
    errorEmailFormato: "Ingresá un correo válido, por ejemplo tu@correo.com.",
    errorMensaje: "El mensaje debe tener al menos {minimo} caracteres.",
    revisarCampos: "Revisá los campos marcados antes de enviar.",
    enviando: "Enviando...",
    formularioOk: "Mensaje enviado. Te respondemos en menos de 24 horas.",
    formularioError: "No se pudo enviar el mensaje. Intentá nuevamente en unos minutos."
  }
};

let productosEnCache = null;

const RAIZ = new URL("../", import.meta.url);

export function rutaDesdeRaiz(ruta) {
  return new URL(ruta, RAIZ).href;
}

export async function cargarJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error("HTTP " + respuesta.status + " al pedir " + url);
  return respuesta.json();
}

function fusionar(base, extra) {
  const resultado = {};
  Object.keys(base).forEach((seccion) => {
    resultado[seccion] = { ...base[seccion], ...((extra && extra[seccion]) || {}) };
  });
  return resultado;
}

export async function cargarSettings() {
  try {
    const settings = await cargarJSON(rutaDesdeRaiz(".vscode/settings.json"));
    return fusionar(SETTINGS_POR_DEFECTO, settings);
  } catch (error) {
    return fusionar(SETTINGS_POR_DEFECTO, {});
  }
}

export async function cargarProductos() {
  if (!productosEnCache) {
    const datos = await cargarJSON(rutaDesdeRaiz("data/productos.json"));
    if (!Array.isArray(datos)) throw new Error("productos.json no contiene una lista");
    productosEnCache = datos;
  }
  return productosEnCache;
}

export async function buscarProducto(id) {
  const productos = await cargarProductos();
  return productos.find((producto) => producto.id === id) || null;
}
