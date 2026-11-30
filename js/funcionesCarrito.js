import { cargarCarrito, guardarCarrito, vaciarStorage, configurarStorage } from "./storage.js";

let cantidadMaxima = 99;

export function configurarCarrito(settings) {
  cantidadMaxima = settings.carrito.cantidadMaxima;
  configurarStorage(settings.carrito.claveStorage);
}

function persistir(carrito) {
  guardarCarrito(carrito);
  window.dispatchEvent(new CustomEvent("carrito:actualizado"));
  return carrito;
}

export function obtenerCarrito() {
  return cargarCarrito();
}

export function agregarProducto(producto) {
  const carrito = cargarCarrito();
  const existente = carrito.find((item) => item.id === producto.id);
  if (existente) {
    existente.cantidad = Math.min(existente.cantidad + 1, cantidadMaxima);
  } else {
    carrito.push({
      id: producto.id,
      titulo: producto.titulo,
      precio: producto.precio,
      imagen: producto.imagen,
      alt: producto.alt,
      cantidad: 1
    });
  }
  return persistir(carrito);
}

export function cambiarCantidad(id, delta) {
  const carrito = cargarCarrito();
  const item = carrito.find((entrada) => entrada.id === id);
  if (!item) return carrito;
  const nueva = item.cantidad + delta;
  if (nueva < 1) return eliminarProducto(id);
  item.cantidad = Math.min(nueva, cantidadMaxima);
  return persistir(carrito);
}

export function fijarCantidad(id, valor) {
  const carrito = cargarCarrito();
  const item = carrito.find((entrada) => entrada.id === id);
  const cantidad = parseInt(valor, 10);
  if (!item) return carrito;
  if (Number.isNaN(cantidad) || cantidad < 1) return persistir(carrito);
  item.cantidad = Math.min(cantidad, cantidadMaxima);
  return persistir(carrito);
}

export function eliminarProducto(id) {
  const carrito = cargarCarrito().filter((item) => item.id !== id);
  return persistir(carrito);
}

export function vaciarCarrito() {
  vaciarStorage();
  window.dispatchEvent(new CustomEvent("carrito:actualizado"));
  return [];
}

export function calcularTotales(carrito = cargarCarrito()) {
  return carrito.reduce(
    (acc, item) => {
      acc.cantidad += item.cantidad;
      acc.total += item.cantidad * item.precio;
      return acc;
    },
    { cantidad: 0, total: 0 }
  );
}
