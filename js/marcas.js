//===================================================
// Carrusel infinito de marcas (logos)
// Técnica: la pista contiene la lista de logos DOS veces seguidas
// y se desplaza con CSS desde 0 hasta -50%. Al llegar a la mitad,
// la segunda copia está exactamente donde empezó la primera,
// así que el salto no se nota y el movimiento parece infinito.
//===================================================

import { marcas } from "./datos.js";

// Segundos que tarda cada logo en recorrer su espacio
// (más alto = más lento). La duración total se calcula sola.
const SEGUNDOS_POR_LOGO = 3;

// Crea el contenido de una tarjeta: el logo o, si no existe, el nombre en texto
function crearSlide(marca, esCopia) {
    const slide = document.createElement("div");
    slide.className = "slide-marca";

    // La segunda copia se oculta a los lectores de pantalla para no leer todo dos veces
    if (esCopia) slide.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.src = marca.logo;
    img.alt = esCopia ? "" : marca.nombre;
    img.title = marca.nombre;
    img.loading = "lazy";

    // Si el archivo del logo no existe, mostramos el nombre de la marca
    img.addEventListener("error", () => {
        const texto = document.createElement("span");
        texto.className = "marca-texto";
        texto.textContent = marca.nombre;
        slide.replaceChildren(texto);
    }, { once: true });

    slide.appendChild(img);
    return slide;
}

export function inicializarMarcas() {
    const pista = document.querySelector("#marcas .slide-track");
    if (!pista || marcas.length === 0) return;

    pista.innerHTML = "";

    // Primera copia (la que leen los lectores de pantalla)
    marcas.forEach(marca => pista.appendChild(crearSlide(marca, false)));
    // Segunda copia (para que el bucle sea continuo)
    marcas.forEach(marca => pista.appendChild(crearSlide(marca, true)));

    // Duración proporcional a la cantidad de marcas: misma velocidad aunque agregues o quites logos
    pista.style.setProperty("--duracion", `${marcas.length * SEGUNDOS_POR_LOGO}s`);
}
