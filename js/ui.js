import { cargarSettings, rutaDesdeRaiz } from "./productos.js";
import { configurarCarrito, calcularTotales } from "./funcionesCarrito.js";

let config = null;
let temporizadorToast = null;

export function configurarUI(settings) {
  config = settings;
}

export function obtenerConfig() {
  return config;
}

export function plantilla(texto, datos = {}) {
  return texto.replace(/\{(\w+)\}/g, (coincidencia, clave) =>
    clave in datos ? datos[clave] : coincidencia
  );
}

export function formatearPrecio(valor) {
  const moneda = config ? config.moneda : { locale: "es-AR", simbolo: "$" };
  return moneda.simbolo + valor.toLocaleString(moneda.locale);
}

export function textoUnidad(cantidad) {
  return cantidad === 1 ? "producto" : "productos";
}

export function actualizarContador() {
  const { cantidad } = calcularTotales();
  const contador = document.getElementById("contador-carrito");
  const enlace = document.getElementById("enlace-carrito");
  if (contador) contador.textContent = cantidad;
  if (enlace) {
    enlace.setAttribute("aria-label", "Carrito, " + cantidad + " " + textoUnidad(cantidad));
  }
}

export async function iniciarApp() {
  const settings = await cargarSettings();
  configurarUI(settings);
  configurarCarrito(settings);
  actualizarContador();
  window.addEventListener("carrito:actualizado", actualizarContador);
  window.addEventListener("storage", () => {
    window.dispatchEvent(new CustomEvent("carrito:actualizado"));
  });
  return settings;
}

export function mostrarEstado(elemento, texto, tipo = "") {
  if (!elemento) return;
  elemento.textContent = texto;
  elemento.classList.remove("es-exito", "es-error");
  if (tipo) elemento.classList.add(tipo === "exito" ? "es-exito" : "es-error");
}

export function mostrarToast(texto) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = texto;
  toast.classList.add("es-visible");
  clearTimeout(temporizadorToast);
  const duracion = config ? config.ui.duracionToast : 2600;
  temporizadorToast = setTimeout(() => toast.classList.remove("es-visible"), duracion);
}

export function crearTarjetaProducto(producto, alAgregar) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "card";

  const imagen = document.createElement("img");
  imagen.src = rutaDesdeRaiz(producto.imagen);
  imagen.alt = producto.alt || producto.titulo;
  imagen.loading = "lazy";
  if (producto.posicionImagen === "center") imagen.classList.add("pos-center");

  const cuerpo = document.createElement("div");
  cuerpo.className = "card-body";

  const titulo = document.createElement("h3");
  titulo.textContent = producto.titulo;

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement("p");
  precio.className = "price";
  precio.textContent = formatearPrecio(producto.precio);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "btn btn-small";
  boton.textContent = "Agregar al carrito";
  boton.setAttribute("aria-label", "Agregar " + producto.titulo + " al carrito");
  boton.addEventListener("click", () => alAgregar(producto));

  cuerpo.append(titulo, descripcion, precio, boton);
  tarjeta.append(imagen, cuerpo);
  return tarjeta;
}

export function renderizarProductos(contenedor, productos, alAgregar) {
  contenedor.replaceChildren(...productos.map((producto) => crearTarjetaProducto(producto, alAgregar)));
}

function crearBotonCantidad(accion, id, etiqueta, texto) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.accion = accion;
  boton.dataset.id = id;
  boton.setAttribute("aria-label", etiqueta);
  boton.textContent = texto;
  return boton;
}

export function renderizarCarrito(contenedor, carrito) {
  contenedor.replaceChildren();

  if (!carrito.length) {
    const vacio = document.createElement("div");
    vacio.className = "cart-empty";
    const texto = document.createElement("p");
    texto.textContent = "Todavía no agregaste juegos.";
    const enlace = document.createElement("a");
    enlace.className = "btn btn-small";
    enlace.href = rutaDesdeRaiz("index.html#productos");
    enlace.textContent = "Ver los juegos";
    vacio.append(texto, enlace);
    contenedor.append(vacio);
    return;
  }

  carrito.forEach((item) => {
    const fila = document.createElement("article");
    fila.className = "cart-item";

    const imagen = document.createElement("img");
    imagen.src = rutaDesdeRaiz(item.imagen);
    imagen.alt = item.alt || item.titulo;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const titulo = document.createElement("h3");
    titulo.textContent = item.titulo;

    const unitario = document.createElement("p");
    unitario.textContent = formatearPrecio(item.precio) + " c/u";

    const cantidad = document.createElement("div");
    cantidad.className = "qty";

    const entrada = document.createElement("input");
    entrada.type = "number";
    entrada.min = "1";
    entrada.max = String(config ? config.carrito.cantidadMaxima : 99);
    entrada.value = item.cantidad;
    entrada.dataset.id = item.id;
    entrada.setAttribute("aria-label", "Cantidad de " + item.titulo);

    cantidad.append(
      crearBotonCantidad("restar", item.id, "Restar una unidad de " + item.titulo, "-"),
      entrada,
      crearBotonCantidad("sumar", item.id, "Sumar una unidad de " + item.titulo, "+")
    );

    info.append(titulo, unitario, cantidad);

    const lateral = document.createElement("div");
    lateral.className = "cart-item-side";

    const subtotal = document.createElement("p");
    subtotal.className = "cart-subtotal";
    subtotal.textContent = formatearPrecio(item.precio * item.cantidad);

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "cart-remove";
    eliminar.dataset.accion = "eliminar";
    eliminar.dataset.id = item.id;
    eliminar.setAttribute("aria-label", "Eliminar " + item.titulo + " del carrito");
    eliminar.textContent = "Eliminar";

    lateral.append(subtotal, eliminar);
    fila.append(imagen, info, lateral);
    contenedor.append(fila);
  });
}

export function actualizarResumen(carrito) {
  const { cantidad, total } = calcularTotales(carrito);
  const cantidadEl = document.getElementById("cantidad-carrito");
  const totalEl = document.getElementById("total-carrito");
  const finalizar = document.getElementById("btn-finalizar");
  const vaciar = document.getElementById("btn-vaciar");
  if (cantidadEl) cantidadEl.textContent = cantidad;
  if (totalEl) totalEl.textContent = formatearPrecio(total);
  if (finalizar) finalizar.disabled = carrito.length === 0;
  if (vaciar) vaciar.disabled = carrito.length === 0;
}
