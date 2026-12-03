//===================================================
// Renderizado y Filtrado de productos en catálogo
//===================================================

import { productos, ofertas } from "./datos.js";
import { obtenerProductosPorPagina, renderizarControlesPaginacion } from "./paginacion.js";
import { NUMERO_WHATSAPP } from "./config.js";

const gridProductos = document.querySelector(".grid-productos");
const paginacionContenedor = document.querySelector(".paginacion-contenedor");
const seccionCatalogo = document.querySelector("#catalogo");

// Variables globales (siempre en minúsculas para comparar)
let categoriaActual = "todos";
let busquedaActual = "";
let paginaActual = 1;
let porPaginaActual = obtenerProductosPorPagina();

// Nombres visibles de cada categoría (para la etiqueta de la tarjeta)
const NOMBRES_CATEGORIA = {
    kits: "Kit solar",
    paneles: "Panel solar",
    baterias: "Batería",
    controladores: "Controlador",
    inversores: "Inversor",
    luminarias: "Luminaria"
};

// Imagen de respaldo si alguna foto no carga: la ilustración de su categoría
function imagenRespaldo(categoria) {
    return `imagenes/categorias/${categoria}.svg`;
}

// Formato de moneda peruana: S/ 1,500.00
export function formatearPrecio(valor) {
    const numero = Number(valor).toLocaleString('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return `S/ ${numero}`;
}

// Quita tildes y pasa a minúsculas ("Batería" -> "bateria")
function normalizar(texto) {
    return String(texto)
        .toLocaleLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

//----------------------------------------------
// Detalle de kits
//----------------------------------------------
const ICONOS_CHIP = {
    panel: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>`,
    bateria: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="16" height="12" rx="2"/><path d="M21 11v4M7 11v4"/></svg>`,
    inversor: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,
    otro: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/></svg>`
};

const ICONO_FLECHA = `<svg class="flecha" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;

const ICONO_WHATSAPP = `<svg viewBox="0 0 32 32" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.8 4.9 2.1 6.9L3.5 29l6.8-1.8c1.8 1 3.8 1.5 5.8 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3Zm0 23.4c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4 1 1-3.9-.3-.4c-1-1.6-1.6-3.5-1.6-5.4C5.6 9.9 10.3 5.4 16 5.4s10.4 4.5 10.4 10.2S21.7 26.4 16 26.4Zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 2.9 1.1 3.5.9 4.1.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.3-.3-.4-.6-.5Z"/></svg>`;

// Separa la cantidad inicial: "2 Paneles solares 450W" -> { cantidad: 2, texto: "Paneles solares 450W" }
function separarCantidad(linea) {
    const coincide = String(linea).trim().match(/^(\d+)\s*[x×]?\s+(.+)$/i);
    if (!coincide) return { cantidad: null, texto: String(linea).trim() };
    return { cantidad: Number(coincide[1]), texto: coincide[2] };
}

// Qué tipo de equipo es una línea (para el color e ícono del chip)
function tipoDeEquipo(texto) {
    if (/panel/i.test(texto)) return "panel";
    if (/bater/i.test(texto)) return "bateria";
    if (/inversor/i.test(texto)) return "inversor";
    return "otro";
}

// Chips con lo esencial del kit.
// Si el kit tiene "destacados" en datos.js se usan tal cual;
// si no, se arman solos a partir de "componentes" (panel, batería e inversor).
function obtenerChips(producto) {
    if (Array.isArray(producto.destacados) && producto.destacados.length > 0) {
        return producto.destacados.map(texto => ({ tipo: tipoDeEquipo(texto), texto }));
    }

    const componentes = Array.isArray(producto.componentes) ? producto.componentes : [];
    const chips = [];

    const buscar = patron => componentes.map(separarCantidad).find(c => patron.test(c.texto));
    const prefijo = c => (c.cantidad && c.cantidad > 1 ? `${c.cantidad}× ` : "");

    const panel = buscar(/panel/i);
    const potenciaPanel = panel && panel.texto.match(/(\d+(?:[.,]\d+)?)\s*(kW|W)\b/i);
    if (potenciaPanel) chips.push({ tipo: "panel", texto: `${prefijo(panel)}Panel ${potenciaPanel[1]}${potenciaPanel[2]}` });

    const bateria = buscar(/bater/i);
    const capacidad = bateria && bateria.texto.match(/(\d+(?:[.,]\d+)?)\s*(kWh|Ah)\b/i);
    if (capacidad) {
        const tecnologia = /litio|lifepo/i.test(bateria.texto) ? "Litio"
            : /gel/i.test(bateria.texto) ? "Gel"
            : /agm/i.test(bateria.texto) ? "AGM" : "Batería";
        chips.push({ tipo: "bateria", texto: `${prefijo(bateria)}${tecnologia} ${capacidad[1]}${capacidad[2]}` });
    }

    const inversor = buscar(/inversor/i);
    const potenciaInversor = inversor && inversor.texto.match(/(\d+(?:[.,]\d+)?)\s*(kW|W)\b/i);
    if (potenciaInversor) chips.push({ tipo: "inversor", texto: `Inversor ${potenciaInversor[1]}${potenciaInversor[2]}` });

    return chips;
}

function htmlChips(producto) {
    const chips = obtenerChips(producto);
    if (chips.length === 0) return "";
    return `<div class="kit-chips">${chips.map(c =>
        `<span class="chip chip-${c.tipo}">${ICONOS_CHIP[c.tipo]}${c.texto}</span>`).join("")}</div>`;
}

// Lista plegable "Ver qué incluye (n)" con la cantidad destacada
function htmlComponentes(producto) {
    const componentes = Array.isArray(producto.componentes) ? producto.componentes : [];
    if (componentes.length === 0) return "";

    const filas = componentes.map(linea => {
        const { cantidad, texto } = separarCantidad(linea);
        const etiqueta = cantidad ? `<span class="cantidad">${cantidad}×</span>` : `<span class="cantidad cantidad-vacia">•</span>`;
        return `<li>${etiqueta}<span>${texto}</span></li>`;
    }).join("");

    return `
      <details class="kit-incluye">
        <summary><span>Ver qué incluye (${componentes.length})</span>${ICONO_FLECHA}</summary>
        <ul class="kit-componentes">${filas}</ul>
      </details>`;
}

function htmlUsos(producto) {
    return producto.usos ? `<p class="kit-usos"><strong>Ideal para:</strong> ${producto.usos}</p>` : "";
}

// Enlace de WhatsApp con el producto ya escrito
function enlaceConsulta(producto) {
    const mensaje = `Hola RA Energy, me interesa el producto: ${producto.nombre} (${formatearPrecio(producto.precio)}). ¿Tienen disponibilidad?`;
    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

// Asigna la imagen y, si falla, usa la ilustración de la categoría.
// Si una foto no se encuentra, avisa en la consola (F12 -> Console)
// qué ruta falló, para que puedas corregir el nombre en datos.js.
function colocarImagen(img, producto) {
    const respaldo = imagenRespaldo(producto.categoria);
    img.src = producto.imagen || respaldo;
    img.addEventListener('error', () => {
        console.warn(`Imagen no encontrada para el producto ${producto.id} (${producto.nombre}): "${producto.imagen}". Se muestra la ilustración de la categoría.`);
        if (!img.src.endsWith(respaldo)) img.src = respaldo;
    }, { once: true });
}

//----------------------------------------------
// Filtros
//----------------------------------------------
function obtenerProductosFiltrados() {
    return productos.filter(producto => {

        const coincideCategoria =
            categoriaActual === "todos" ||
            categoriaActual === normalizar(producto.categoria);

        const texto = busquedaActual;
        const coincideBusqueda =
            normalizar(producto.nombre).includes(texto) ||
            normalizar(producto.categoria).includes(texto) ||
            normalizar(producto.descripcion || "").includes(texto) ||
            normalizar(producto.usos || "").includes(texto) ||
            normalizar((producto.componentes || []).join(" ")).includes(texto);

        return coincideCategoria && coincideBusqueda;
    });
}

//----------------------------------------------
// Renderización del catálogo (con paginación)
//----------------------------------------------
export function renderizarTarjetas() {
    gridProductos.innerHTML = "";

    const productosFiltrados = obtenerProductosFiltrados();

    if (productosFiltrados.length === 0) {
        gridProductos.innerHTML = `
          <p class="sin-resultados">
            No se encontraron productos con esas características.
          </p>
        `;
        paginacionContenedor.innerHTML = "";
        return;
    }

    // Según el tamaño de pantalla, cuántos productos van por página
    const porPagina = obtenerProductosPorPagina();
    porPaginaActual = porPagina;

    const totalPaginas = Math.ceil(productosFiltrados.length / porPagina);

    if (paginaActual > totalPaginas) {
        paginaActual = 1;
    }

    const inicio = (paginaActual - 1) * porPagina;
    const fin = inicio + porPagina;

    // Solo renderizamos los productos de la página actual
    const productosPaginaActual = productosFiltrados.slice(inicio, fin);

    productosPaginaActual.forEach(producto => {
        const esKit = producto.categoria === "kits";
        const articulo = document.createElement('article');
        articulo.className = `tarjeta-producto${esKit ? " tarjeta-kit" : ""}`;
        articulo.innerHTML = `
          <div class="tarjeta-imagen">
            <img alt="${producto.alt || producto.nombre}" loading="lazy">
            <span class="etiqueta-categoria">${NOMBRES_CATEGORIA[producto.categoria] || producto.categoria}</span>
          </div>
          <div class="tarjeta-cuerpo">
            <h3>${producto.nombre}</h3>
            ${esKit ? htmlChips(producto) : ""}
            ${producto.descripcion ? `<p class="descripcion">${producto.descripcion}</p>` : ""}
            <p class="precio">${formatearPrecio(producto.precio)} <span>/${producto.unidad}</span></p>
            ${htmlComponentes(producto)}
            ${htmlUsos(producto)}
            <div class="tarjeta-acciones">
              <button class="btn btn-agregar" data-id="${producto.id}" data-nombre="${producto.nombre}" data-precio="${producto.precio}">Agregar al carrito</button>
              <a class="btn-consultar" href="${enlaceConsulta(producto)}" target="_blank" rel="noopener">${ICONO_WHATSAPP}<span>Consultar por WhatsApp</span></a>
            </div>
          </div>
        `;

        colocarImagen(articulo.querySelector('img'), producto);
        gridProductos.appendChild(articulo);
    });

    renderizarControlesPaginacion(
        paginacionContenedor,
        paginaActual,
        totalPaginas,
        nuevaPagina => {
            paginaActual = nuevaPagina;
            renderizarTarjetas();
            seccionCatalogo.scrollIntoView({ behavior: "smooth" });
        }
    );
}

//----------------------------------------------
// Ofertas de la semana (carrusel de "Destacados")
// Cada oferta toma nombre, precio e imagen del producto del catálogo
//----------------------------------------------
export function renderizarOfertas() {
    const contenedorOfertas = document.querySelector("#destacados .swiper-wrapper");
    if (!contenedorOfertas) return;

    contenedorOfertas.innerHTML = "";

    ofertas.forEach(oferta => {
        const producto = productos.find(p => p.id === oferta.idProducto);
        if (!producto) return; // si el id no existe, se omite la oferta

        const antes = Number(oferta.precioAntes) || 0;
        const hayDescuento = antes > producto.precio;
        const descuento = hayDescuento ? Math.round((1 - producto.precio / antes) * 100) : 0;

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta swiper-slide";
        tarjeta.innerHTML = `
            ${oferta.etiqueta ? `<span class="etiqueta-oferta">${oferta.etiqueta}</span>` : ""}
            ${hayDescuento ? `<span class="descuento">-${descuento}%</span>` : ""}
            <img alt="${producto.alt || producto.nombre}" loading="lazy">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion || producto.usos || ""}</p>
            ${hayDescuento ? `<p class="precio-antes">Antes ${formatearPrecio(antes)}</p>` : ""}
            <p class="precio-oferta">${formatearPrecio(producto.precio)}</p>
            <button class="btn btn-agregar" data-id="${producto.id}" data-nombre="${producto.nombre}" data-precio="${producto.precio}">Agregar al Carrito</button>
        `;
        colocarImagen(tarjeta.querySelector("img"), producto);
        contenedorOfertas.appendChild(tarjeta);
    });
}

//----------------------------------------------------
// Inicializar filtros
//----------------------------------------------------
function inicializarFiltros() {
    const botonesFiltradores = document.querySelectorAll('#catalogo .botones button');

    botonesFiltradores.forEach(boton => {
        boton.addEventListener('click', () => {
            botonesFiltradores.forEach(b => b.classList.remove('activo'));

            boton.classList.add('activo');
            categoriaActual = normalizar(boton.dataset.filter);

            paginaActual = 1;
            renderizarTarjetas();
        });
    });

    const inputBusqueda = document.querySelector("#catalogo .busqueda input");
    const botonBusqueda = document.querySelector("#catalogo .busqueda button");

    const buscar = () => {
        busquedaActual = normalizar(inputBusqueda.value);
        paginaActual = 1;
        renderizarTarjetas();
    };

    inputBusqueda.addEventListener('input', buscar);
    inputBusqueda.addEventListener('keydown', evento => {
        if (evento.key === 'Enter') buscar();
    });
    botonBusqueda.addEventListener('click', buscar);
}

//----------------------------------------------------
// Re-paginar si cambia el tamaño de pantalla (girar el celular, etc.)
//----------------------------------------------------
function escucharCambioDeTamanio() {
    let temporizador;
    window.addEventListener('resize', () => {
        clearTimeout(temporizador);
        temporizador = setTimeout(() => {
            if (obtenerProductosPorPagina() !== porPaginaActual) {
                paginaActual = 1;
                renderizarTarjetas();
            }
        }, 200);
    });
}

//----------------------------------------------------
// Inicialización de catálogo
//----------------------------------------------------
export function inicializarCatalogo() {
    inicializarFiltros();
    renderizarTarjetas();
    escucharCambioDeTamanio();
}