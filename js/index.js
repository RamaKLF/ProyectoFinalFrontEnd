import { cargarProductos } from "./productos.js";
import { agregarProducto } from "./funcionesCarrito.js";
import { iniciarApp, renderizarProductos, mostrarEstado, mostrarToast, plantilla } from "./ui.js";

async function iniciar() {
  const settings = await iniciarApp();
  const lista = document.getElementById("lista-productos");
  const estado = document.getElementById("estado-productos");
  if (!lista) return;

  mostrarEstado(estado, settings.mensajes.cargandoProductos);

  try {
    const productos = await cargarProductos();
    renderizarProductos(lista, productos, (producto) => {
      agregarProducto(producto);
      mostrarToast(plantilla(settings.mensajes.productoAgregado, { titulo: producto.titulo }));
    });
    mostrarEstado(estado, "");
  } catch (error) {
    mostrarEstado(estado, settings.mensajes.errorProductos, "error");
  }
}

document.addEventListener("DOMContentLoaded", iniciar);
