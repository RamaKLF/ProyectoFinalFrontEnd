import {
  obtenerCarrito,
  cambiarCantidad,
  fijarCantidad,
  eliminarProducto,
  vaciarCarrito,
  calcularTotales
} from "./funcionesCarrito.js";
import {
  iniciarApp,
  renderizarCarrito,
  actualizarResumen,
  mostrarEstado,
  formatearPrecio,
  plantilla,
  textoUnidad
} from "./ui.js";

async function iniciar() {
  const settings = await iniciarApp();
  const lista = document.getElementById("lista-carrito");
  const estado = document.getElementById("estado-carrito");
  if (!lista) return;

  function pintar() {
    const carrito = obtenerCarrito();
    renderizarCarrito(lista, carrito);
    actualizarResumen(carrito);
  }

  function restaurarFoco(accion, id) {
    const objetivo = lista.querySelector('[data-accion="' + accion + '"][data-id="' + id + '"]');
    if (objetivo) objetivo.focus();
  }

  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;
    const { accion, id } = boton.dataset;
    mostrarEstado(estado, "");
    if (accion === "sumar") cambiarCantidad(id, 1);
    if (accion === "restar") cambiarCantidad(id, -1);
    if (accion === "eliminar") eliminarProducto(id);
    restaurarFoco(accion, id);
  });

  lista.addEventListener("change", (evento) => {
    if (evento.target.matches("input[data-id]")) {
      mostrarEstado(estado, "");
      fijarCantidad(evento.target.dataset.id, evento.target.value);
    }
  });

  document.getElementById("btn-vaciar").addEventListener("click", () => {
    vaciarCarrito();
    mostrarEstado(estado, "");
  });

  document.getElementById("btn-finalizar").addEventListener("click", () => {
    const carrito = obtenerCarrito();
    if (!carrito.length) {
      mostrarEstado(estado, settings.mensajes.carritoVacio, "error");
      return;
    }
    const { cantidad, total } = calcularTotales(carrito);
    vaciarCarrito();
    mostrarEstado(
      estado,
      plantilla(settings.mensajes.compraExitosa, {
        cantidad,
        unidad: textoUnidad(cantidad),
        total: formatearPrecio(total)
      }),
      "exito"
    );
  });

  window.addEventListener("carrito:actualizado", pintar);
  pintar();
}

document.addEventListener("DOMContentLoaded", iniciar);
