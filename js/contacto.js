import { obtenerCarrito } from "./funcionesCarrito.js";
import { iniciarApp, mostrarEstado, plantilla } from "./ui.js";

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function iniciar() {
  const settings = await iniciarApp();
  const formulario = document.getElementById("formulario-contacto");
  const estado = document.getElementById("estado-formulario");
  if (!formulario) return;

  const { mensajes } = settings;
  const { endpoint, minimoNombre, minimoMensaje } = settings.formulario;
  formulario.action = endpoint;

  const reglas = {
    nombre: (valor) =>
      valor.trim().length < minimoNombre ? plantilla(mensajes.errorNombre, { minimo: minimoNombre }) : "",
    email: (valor) =>
      !valor.trim()
        ? mensajes.errorEmailVacio
        : !PATRON_EMAIL.test(valor.trim())
        ? mensajes.errorEmailFormato
        : "",
    mensaje: (valor) =>
      valor.trim().length < minimoMensaje ? plantilla(mensajes.errorMensaje, { minimo: minimoMensaje }) : ""
  };

  const campos = Array.from(formulario.querySelectorAll("input, textarea"));

  function validarCampo(campo) {
    const error = reglas[campo.name](campo.value);
    document.getElementById(campo.id + "-error").textContent = error;
    campo.setAttribute("aria-invalid", error ? "true" : "false");
    return !error;
  }

  const campoMensaje = document.getElementById("mensaje");
  const carrito = obtenerCarrito();
  if (campoMensaje && carrito.length && !campoMensaje.value.trim()) {
    const detalle = carrito.map((item) => item.titulo + " x" + item.cantidad).join(", ");
    campoMensaje.value = "Quiero comprar: " + detalle + ".";
  }

  campos.forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (campo.getAttribute("aria-invalid") === "true") validarCampo(campo);
    });
  });

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    mostrarEstado(estado, "");

    const resultados = campos.map(validarCampo);
    if (resultados.includes(false)) {
      campos[resultados.indexOf(false)].focus();
      mostrarEstado(estado, mensajes.revisarCampos, "error");
      return;
    }

    const boton = formulario.querySelector("button[type='submit']");
    boton.disabled = true;
    mostrarEstado(estado, mensajes.enviando);

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" }
      });
      if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
      formulario.reset();
      campos.forEach((campo) => campo.setAttribute("aria-invalid", "false"));
      mostrarEstado(estado, mensajes.formularioOk, "exito");
    } catch (error) {
      mostrarEstado(estado, mensajes.formularioError, "error");
    } finally {
      boton.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", iniciar);
