//===========================================
// Variables
//===========================================

import { productos } from "./datos.js";
import { NUMERO_WHATSAPP, NOMBRE_NEGOCIO } from "./config.js";

// Catálogo indexado por id, para tomar siempre el nombre y precio vigentes desde datos.js
// (las ofertas usan los mismos ids del catálogo)
const catalogoPorId = new Map(
    productos.map(p => [String(p.id), p])
);

// Cargamos el carrito guardado y lo validamos:
// - se eliminan productos que ya no existen (por ejemplo, ofertas antiguas)
// - se actualizan nombre y precio con los valores actuales de datos.js
function cargarCarritoGuardado() {
    try {
        const guardado = JSON.parse(localStorage.getItem('ra-energy-carrito')) || [];
        if (!Array.isArray(guardado)) return [];
        return guardado
            .filter(item => catalogoPorId.has(String(item.id)))
            .map(item => {
                const actual = catalogoPorId.get(String(item.id));
                return {
                    id: String(actual.id),
                    nombre: actual.nombre,
                    precio: Number(actual.precio) || 0,
                    cantidad: Math.max(1, Number(item.cantidad) || 1)
                };
            });
    } catch (error) {
        return [];
    }
}

let carrito = cargarCarritoGuardado();

const lateralCarrito = document.querySelector('#carrito');
const overlayCarrito = document.querySelector('#overlay-carrito');
const btnCerrarCarrito = document.querySelector('#btn-cerrar-carrito');
const btnCarroSuperior = document.querySelector('#btn-carrito');

// Las variables del carrito para conectar con el html
const carritoContenedor = document.querySelector('.carrito-items');
const carritoTotal = document.querySelector('#carrito-total');
const carritoContador = document.querySelector('#contador-carrito');

const wa = document.querySelector('#btn-enviar-whatsApp-carrito');

// Formato de moneda peruana: S/ 1,500.00
function formatearPrecio(valor) {
    const numero = Number(valor).toLocaleString('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return `S/ ${numero}`;
}

function abrirCarrito() {
    lateralCarrito.classList.add('abierto');
    overlayCarrito.classList.add('activo');
}

function cerrarCarrito() {
    overlayCarrito.classList.remove('activo');
    lateralCarrito.classList.remove('abierto');
}


//===========================================
// Botones agregar
//===========================================
function escucharBotonesAgregar() {
    document.addEventListener('click', evento => {
        const boton = evento.target.closest('.btn-agregar');

        if (!boton) return;

        const id = String(boton.dataset.id);
        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio) || 0;

        // Lo agregamos al carro (variable global)
        // Primero verificamos si existe
        const existe = carrito.find(item => item.id === id);
        if (existe) {
            existe.cantidad++;
        } else {
            carrito.push({
                id,
                nombre,
                precio,
                cantidad: 1
            });
        }

        // Actualizar la renderización del carrito
        actualizarCarrito();
        // Abrir el carrito
        abrirCarrito();
    });
}


//===========================================
// Actualizar y renderizar el carrito
//===========================================
function actualizarCarrito() {

    localStorage.setItem('ra-energy-carrito', JSON.stringify(carrito));
    carritoContenedor.innerHTML = "";

    // Si está vacío mostramos el mensaje y salimos
    if (carrito.length === 0) {
        carritoContenedor.innerHTML = `
        <p class="carrito-vacio">El carrito está vacío.</p>
        `;
        carritoTotal.textContent = formatearPrecio(0);
        carritoContador.textContent = 0;
        return;
    }

    // Si no está vacío, inicializo el total y el contador y recorro el array
    let total = 0;
    let totalUnidades = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;

        total += subtotal;
        totalUnidades += item.cantidad;

        // Creo un elemento hijo de .carrito-items
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('item-carrito');

        itemDiv.innerHTML = `
            <div class="item-info">
                <h4>${item.nombre}</h4>
                <p>${formatearPrecio(item.precio)} x ${item.cantidad} = ${formatearPrecio(subtotal)}</p>
            </div>
            <div class="item-controles">
                <button class="btn-cantidad" data-accion="restar" data-id="${item.id}">-</button>
                <span>${item.cantidad}</span>
                <button class="btn-cantidad" data-accion="sumar" data-id="${item.id}">+</button>
                <button class="btn-eliminar" data-accion="eliminar" data-id="${item.id}" aria-label="Eliminar">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e53935"><path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z"/></svg>
                </button>
            </div>
        `;
        carritoContenedor.appendChild(itemDiv);
    });

    // Después de recorrer todo
    carritoTotal.textContent = formatearPrecio(total);
    carritoContador.textContent = totalUnidades;
}


//===========================================
// Funciones de cantidad y eliminación
//===========================================
function cambiarCantidad(id, cambio) {
    const item = carrito.find(p => p.id === id);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        eliminarItem(id);
    } else {
        actualizarCarrito();
    }
}

function eliminarItem(id) {
    // Nos quedamos con todos excepto el que se quiere eliminar
    carrito = carrito.filter(p => p.id !== id);
    actualizarCarrito();
}

function escucharBotonesDentroCarrito() {
    // Analizamos cualquier click dentro del carrito
    carritoContenedor.addEventListener('click', evento => {
        // Tomamos solo los eventos provenientes de un button
        const boton = evento.target.closest("button");
        if (!boton) return;

        // Desestructuración: asignar 2 valores en una sola sentencia
        const { accion, id } = boton.dataset;

        if (accion === "sumar") {
            cambiarCantidad(id, 1);
        }
        if (accion === "restar") {
            cambiarCantidad(id, -1);
        }
        if (accion === "eliminar") {
            eliminarItem(id);
        }
    });
}


//===========================================
// Enviar WA
//===========================================
function enviarWA() {
    if (carrito.length === 0) {
        alert("Agrega al menos un producto al carrito antes de realizar el pedido");
        return;
    }

    let mensaje = `*Nuevo Pedido - ${NOMBRE_NEGOCIO}*\n\n`;
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.cantidad * item.precio;
        total += subtotal;
        mensaje += `• ${item.nombre} x ${item.cantidad} = ${formatearPrecio(subtotal)}\n`;

        // Si es un kit con componentes, se detalla lo que incluye
        const producto = catalogoPorId.get(String(item.id));
        if (producto && Array.isArray(producto.componentes) && producto.componentes.length > 0) {
            producto.componentes.forEach(c => {
                mensaje += `     - ${c}\n`;
            });
        }
    });

    mensaje += `\n*Total estimado: ${formatearPrecio(total)}*\n\n`;
    mensaje += `Por favor, confírmenme stock, costo de envío o instalación y medios de pago. Gracias.`;

    const mensajeCodificado = encodeURIComponent(mensaje);

    window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${mensajeCodificado}`, "_blank");
}


//===========================================
// Inicialización
//===========================================
export function inicializarCarrito() {

    btnCarroSuperior.addEventListener('click', abrirCarrito);
    btnCerrarCarrito.addEventListener('click', cerrarCarrito);
    overlayCarrito.addEventListener('click', cerrarCarrito);

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') cerrarCarrito();
    });

    // Escuchar el botón de enviar por WhatsApp
    wa.addEventListener('click', enviarWA);

    // Escuchar botones agregar
    escucharBotonesAgregar();

    // Escuchar botones dentro del carrito
    escucharBotonesDentroCarrito();

    // Actualizar el carrito (la renderización)
    actualizarCarrito();
}