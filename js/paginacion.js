//===================================================
// Paginación del catálogo
//===================================================

// Cantidad de productos por página según el ancho de pantalla
export function obtenerProductosPorPagina() {
    const anchoPantalla = window.innerWidth;

    if (anchoPantalla <= 500) {
        return 4;
    } else if (anchoPantalla <= 767) {
        return 4;
    } else if (anchoPantalla <= 1024) {
        return 6;
    } else {
        return 8;
    }
}

// Íconos de flecha en SVG (no dependen de fuentes externas)
const ICONO_ANTERIOR = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1.4 14.6L8.8 12l4.6-4.6L14.8 8.8 11.6 12l3.2 3.2-1.4 1.4Z"/>
    </svg>`;

const ICONO_SIGUIENTE = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.4 14.6-1.4-1.4 3.2-3.2-3.2-3.2 1.4-1.4 4.6 4.6-4.6 4.6Z"/>
    </svg>`;

// Cuántas páginas vecinas se muestran a cada lado de la actual
// (1 = se ve la anterior y la siguiente). Súbelo a 2 si quieres más números.
const PAGINAS_VECINAS = 1;

// Devuelve la lista de páginas a mostrar, por ejemplo: [1, "…", 5, 6, 7, "…", 13]
function obtenerPaginasVisibles(paginaActual, totalPaginas) {
    const paginas = [];
    const desde = Math.max(2, paginaActual - PAGINAS_VECINAS);
    const hasta = Math.min(totalPaginas - 1, paginaActual + PAGINAS_VECINAS);

    paginas.push(1);
    if (desde > 2) paginas.push("…");
    for (let i = desde; i <= hasta; i++) paginas.push(i);
    if (hasta < totalPaginas - 1) paginas.push("…");
    if (totalPaginas > 1) paginas.push(totalPaginas);

    return paginas;
}

export function renderizarControlesPaginacion(
    // Son los valores que recibimos
    contenedor,
    paginaActual,
    totalPaginas,
    cambiarPagina
) {
    // Ponemos el contenedor en vacío
    contenedor.innerHTML = "";

    if (totalPaginas <= 1) return;

    // Si hay más de una página creamos los botones y los agregamos al html

    // Botón anterior
    const btnAnterior = document.createElement("button");
    btnAnterior.type = "button";
    btnAnterior.className = "btn-pagina flecha";
    btnAnterior.setAttribute("aria-label", "Página anterior");
    btnAnterior.innerHTML = ICONO_ANTERIOR;

    // Cuando estamos en la página 1, deshabilitamos la flecha anterior
    btnAnterior.disabled = paginaActual === 1;

    btnAnterior.addEventListener('click', () => {
        if (paginaActual > 1) {
            cambiarPagina(paginaActual - 1);
        }
    });
    contenedor.appendChild(btnAnterior);

    // Los números: solo mostramos la primera, la última y las vecinas
    // de la página actual. El resto se reemplaza por "…"
    // Ejemplo: ‹ 1 … 5 6 7 … 13 ›
    obtenerPaginasVisibles(paginaActual, totalPaginas).forEach(pagina => {
        if (pagina === "…") {
            const puntos = document.createElement("span");
            puntos.className = "btn-pagina puntos";
            puntos.textContent = "…";
            contenedor.appendChild(puntos);
            return;
        }

        const btnNumero = document.createElement("button");
        btnNumero.type = "button";
        btnNumero.className = `btn-pagina numero ${pagina === paginaActual ? "activa" : ""}`;
        btnNumero.textContent = pagina;

        btnNumero.addEventListener('click', () => {
            cambiarPagina(pagina);
        });

        contenedor.appendChild(btnNumero);
    });

    // Indicador "Página X de Y" (solo se ve en celulares, donde se ocultan los números)
    const indicador = document.createElement("span");
    indicador.className = "pagina-indicador";
    indicador.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    contenedor.appendChild(indicador);

    // Botón siguiente
    const btnSiguiente = document.createElement("button");
    btnSiguiente.type = "button";
    btnSiguiente.className = "btn-pagina flecha";
    btnSiguiente.setAttribute("aria-label", "Página siguiente");
    btnSiguiente.innerHTML = ICONO_SIGUIENTE;

    // Si es la última página, no hay siguiente
    btnSiguiente.disabled = paginaActual === totalPaginas;

    btnSiguiente.addEventListener('click', () => {
        if (paginaActual < totalPaginas) {
            cambiarPagina(paginaActual + 1);
        }
    });

    contenedor.appendChild(btnSiguiente);
}
