//===================================================
// Renderizado y Filtrado de productos en catálogo
//===================================================

import { productos, ofertas } from "./datos.js";
import { obtenerProductosPorPagina, renderizarControlesPaginacion } from "./paginacion.js";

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

// Ícono ✓ para la lista de componentes (SVG, no depende de fuentes)
const ICONO_CHECK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17.5 8.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Detalle de kits: lista "Incluye" + "Ideal para".
// Solo se dibuja lo que exista en datos.js (si un kit no tiene componentes, no se muestra la lista).
function detalleKit(producto) {
    let html = "";
    const componentes = Array.isArray(producto.componentes) ? producto.componentes : [];

    if (componentes.length > 0) {
        html += `
          <div class="kit-detalle">
            <p class="kit-titulo">Incluye:</p>
            <ul class="kit-componentes">
              ${componentes.map(c => `<li>${ICONO_CHECK}<span>${c}</span></li>`).join("")}
            </ul>
          </div>`;
    }
    if (producto.usos) {
        html += `<p class="kit-usos"><strong>Ideal para:</strong> ${producto.usos}</p>`;
    }
    return html;
}

// Asigna la imagen y, si falla, usa la ilustración de la categoría
function colocarImagen(img, producto) {
    const respaldo = imagenRespaldo(producto.categoria);
    img.src = producto.imagen || respaldo;
    img.addEventListener('error', () => {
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
        const articulo = document.createElement('article');
        articulo.className = "tarjeta-producto";
        articulo.innerHTML = `
          <div class="tarjeta-imagen">
            <img alt="${producto.alt || producto.nombre}" loading="lazy">
            <span class="etiqueta-categoria">${NOMBRES_CATEGORIA[producto.categoria] || producto.categoria}</span>
          </div>
          <h3>${producto.nombre}</h3>
          ${producto.descripcion ? `<p class="descripcion">${producto.descripcion}</p>` : ""}
          ${detalleKit(producto)}
          <p class="precio">${formatearPrecio(producto.precio)} <span>/${producto.unidad}</span></p>
          <button class="btn btn-agregar" data-id="${producto.id}" data-nombre="${producto.nombre}" data-precio="${producto.precio}">Agregar al Carrito</button>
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
