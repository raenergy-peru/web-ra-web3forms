import { inicializarCatalogo, renderizarOfertas } from "./renderizado.js";
import { inicializarCarrito } from "./carrito.js";
import { inicializarMarcas } from "./marcas.js";
import { inicializarPreguntas } from "./preguntas.js";
import { NUMERO_WHATSAPP, NOMBRE_NEGOCIO, MENSAJE_BOTON_FLOTANTE, DATOS_CONTACTO, REDES_SOCIALES, WEB3FORMS_ACCESS_KEY, ASUNTO_CORREO, NOMBRE_REMITENTE } from "./config.js";

//=======================================
//===Menú hamburguesa===
//=======================================
function inicializarMenu() {
    const iconMenu = document.querySelector('#btn-menu');

    // Agregamos o quitamos la clase del body al hacer click en el botón menú
    iconMenu.addEventListener('click', () => {
        document.body.classList.toggle('abrir-menu');
    });

    // Al hacer scroll se cierra el menú y se agrega sombra al header
    window.addEventListener('scroll', () => {
        document.body.classList.remove('abrir-menu');

        if (window.scrollY > 30) {
            document.body.classList.add('sombra');
        } else {
            document.body.classList.remove('sombra');
        }
    });
}

//=======================================
//===Botón flotante de WhatsApp===
//=======================================
function inicializarBotonFlotante() {
    const boton = document.querySelector('#whatsapp-flotante');
    if (!boton) return;
    boton.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_BOTON_FLOTANTE)}`;
}

//=======================================
//===Carrusel Swiper (ofertas de la semana)===
//=======================================
function inicializarSwiper() {

    // Primero dibujamos las tarjetas de ofertas desde datos.js
    renderizarOfertas();

    // Si la librería Swiper no cargó (sin internet), las ofertas se ven en grilla
    if (typeof Swiper === "undefined") {
        console.warn("Swiper no está disponible: las ofertas se muestran sin carrusel.");
        document.querySelector('.galeria')?.classList.add('sin-swiper');
        return;
    }

    new Swiper('.galeria', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2, spaceBetween: 20 },
            900: { slidesPerView: 3, spaceBetween: 30 },
            1200: { slidesPerView: 4, spaceBetween: 30 },
        },
    });
}

//=======================================
//===Formulario de contacto (correo o WhatsApp)===
//=======================================
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function mostrarEstado(elemento, tipo, texto) {
    elemento.hidden = false;
    elemento.className = `estado-formulario ${tipo}`;
    elemento.textContent = texto;
}

function leerFormulario() {
    return {
        nombre: document.querySelector('#nombre').value.trim(),
        telefono: document.querySelector('#telefono').value.trim(),
        email: document.querySelector('#email').value.trim(),
        interes: document.querySelector('#interes').value,
        mensaje: document.querySelector('#mensaje').value.trim(),
        trampa: document.querySelector('#empresa_web')?.value.trim() || ""
    };
}

function validarDatos(datos) {
    if (!datos.nombre || !datos.telefono || !datos.email || !datos.mensaje) {
        return "Por favor, completa tu nombre, teléfono, email y consulta.";
    }
    if (!EMAIL_VALIDO.test(datos.email)) {
        return "Revisa tu email: parece que está mal escrito.";
    }
    return "";
}

function enviarPorWhatsApp(datos) {
    const textoMensaje =
        `*Consulta desde la web - ${NOMBRE_NEGOCIO}*\n\n` +
        `*Nombre:* ${datos.nombre}\n` +
        `*Teléfono:* ${datos.telefono}\n` +
        `*Email:* ${datos.email}\n` +
        `*Me interesa:* ${datos.interes}\n\n` +
        `*Consulta:*\n${datos.mensaje}`;

    window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(textoMensaje)}`, "_blank");
}

const URL_WEB3FORMS = "https://api.web3forms.com/submit";

async function enviarPorCorreo(datos) {
    if (!WEB3FORMS_ACCESS_KEY) {
        return { ok: false, motivo: "sin-clave" };
    }

    // Si el campo trampa está lleno es un robot: fingimos éxito y no enviamos
    if (datos.trampa !== "") {
        return { ok: true };
    }

    // Espera como máximo 15 segundos
    const control = new AbortController();
    const limite = setTimeout(() => control.abort(), 15000);

    try {
        const respuesta = await fetch(URL_WEB3FORMS, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `${ASUNTO_CORREO}: ${datos.nombre}`,
                from_name: NOMBRE_REMITENTE,
                replyto: datos.email,          // al pulsar "Responder" le contestas al cliente
                botcheck: false,
                // Estos campos aparecen tal cual en el correo que recibes
                "Nombre": datos.nombre,
                "Teléfono": datos.telefono,
                "Email": datos.email,
                "Le interesa": datos.interes,
                "Consulta": datos.mensaje
            }),
            signal: control.signal
        });

        const resultado = await respuesta.json().catch(() => ({}));
        if (respuesta.ok && resultado.success === true) return { ok: true };

        console.warn("Web3Forms respondió:", respuesta.status, resultado.message || resultado);
        return { ok: false, motivo: respuesta.status === 429 ? "limite" : "servicio" };
    } catch (error) {
        return { ok: false, motivo: "red" };
    } finally {
        clearTimeout(limite);
    }
}

function inicializarFormulario() {
    const formulario = document.querySelector('#formContacto');
    if (!formulario) return;

    const estado = formulario.querySelector('.estado-formulario');
    const botones = formulario.querySelectorAll('.botones-envio button');

    formulario.addEventListener('submit', async evento => {
        evento.preventDefault();

        // ¿Qué botón se presionó? (Enter dentro de un campo = correo)
        const canal = evento.submitter?.dataset.canal || "correo";
        const datos = leerFormulario();

        const error = validarDatos(datos);
        if (error) {
            mostrarEstado(estado, "error", error);
            return;
        }

        if (canal === "whatsapp") {
            enviarPorWhatsApp(datos);
            estado.hidden = true;
            formulario.reset();
            return;
        }

        // Envío por correo
        botones.forEach(b => b.disabled = true);
        mostrarEstado(estado, "enviando", "Enviando tu consulta…");

        const resultado = await enviarPorCorreo(datos);

        botones.forEach(b => b.disabled = false);

        if (resultado.ok) {
            mostrarEstado(estado, "exito", "¡Gracias! Recibimos tu consulta y te responderemos pronto.");
            formulario.reset();
        } else if (resultado.motivo === "sin-clave") {
            mostrarEstado(estado, "error", "El envío por correo aún no está configurado. Por favor, usa el botón de WhatsApp.");
            console.warn("Falta pegar la Access Key de Web3Forms en js/config.js (WEB3FORMS_ACCESS_KEY).");
        } else if (resultado.motivo === "limite") {
            mostrarEstado(estado, "error", "Se enviaron muchas consultas seguidas. Espera un momento o usa el botón de WhatsApp.");
        } else {
            mostrarEstado(estado, "error", "No pudimos enviar tu consulta por correo. Intenta de nuevo o usa el botón de WhatsApp.");
        }
    });
}

//=======================================
//===Datos de contacto (desde config.js)===
//=======================================
function aplicarDatosContacto() {
    const telefonoLink = `tel:+${NUMERO_WHATSAPP}`;

    document.querySelectorAll('[data-contacto="telefono"]').forEach(el => {
        el.textContent = DATOS_CONTACTO.telefonoVisible;
        if (el.tagName === "A") el.href = telefonoLink;
    });
    document.querySelectorAll('[data-contacto="email"]').forEach(el => {
        el.textContent = DATOS_CONTACTO.email;
        if (el.tagName === "A") el.href = `mailto:${DATOS_CONTACTO.email}`;
    });
    document.querySelectorAll('[data-contacto="direccion"]').forEach(el => {
        el.textContent = DATOS_CONTACTO.direccion;
    });
}

//=======================================
//===Footer: redes, año y enlaces a categorías===
//=======================================
const ICONOS_REDES = {
    whatsapp: '<path d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.8 4.9 2.1 6.9L3.5 29l6.8-1.8c1.8 1 3.8 1.5 5.8 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3Zm0 23.4c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4 1 1-3.9-.3-.4c-1-1.6-1.6-3.5-1.6-5.4C5.6 9.9 10.3 5.4 16 5.4s10.4 4.5 10.4 10.2S21.7 26.4 16 26.4Zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 2.9 1.1 3.5.9 4.1.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.3-.3-.4-.6-.5Z"/>',
    facebook: '<path d="M18.5 29V17.4h3.9l.6-4.5h-4.5V10c0-1.3.4-2.2 2.2-2.2h2.4v-4A32 32 0 0 0 19.6 3.6c-3.4 0-5.8 2.1-5.8 5.9v3.4H10v4.5h3.8V29h4.7Z"/>',
    instagram: '<path d="M16 5.9c3.3 0 3.7 0 5 .1 3.3.2 4.9 1.7 5 5 .1 1.3.1 1.7.1 5s0 3.7-.1 5c-.2 3.3-1.7 4.8-5 5-1.3.1-1.7.1-5 .1s-3.7 0-5-.1c-3.3-.2-4.8-1.7-5-5-.1-1.3-.1-1.7-.1-5s0-3.7.1-5c.2-3.3 1.7-4.8 5-5 1.3-.1 1.7-.1 5-.1ZM16 3.5c-3.4 0-3.8 0-5.1.1C6.4 3.8 3.8 6.4 3.6 10.9 3.5 12.2 3.5 12.6 3.5 16s0 3.8.1 5.1c.2 4.5 2.8 7.1 7.3 7.3 1.3.1 1.7.1 5.1.1s3.8 0 5.1-.1c4.5-.2 7.1-2.8 7.3-7.3.1-1.3.1-1.7.1-5.1s0-3.8-.1-5.1c-.2-4.5-2.8-7.1-7.3-7.3-1.3-.1-1.7-.1-5.1-.1Zm0 6.1a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8Zm0 10.6a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4Zm6.7-12.4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>',
    tiktok: '<path d="M22.6 8.2A5.6 5.6 0 0 1 20.4 4h-4.1v16.4a3.5 3.5 0 1 1-3.5-3.5c.4 0 .7 0 1 .1v-4.2a7.6 7.6 0 1 0 6.6 7.6v-8.4a9.6 9.6 0 0 0 5.6 1.8V9.7c-1.3 0-2.5-.5-3.4-1.5Z"/>',
    youtube: '<path d="M29.4 9.4a3.5 3.5 0 0 0-2.5-2.5C24.7 6.3 16 6.3 16 6.3s-8.7 0-10.9.6a3.5 3.5 0 0 0-2.5 2.5C2 11.6 2 16 2 16s0 4.4.6 6.6a3.5 3.5 0 0 0 2.5 2.5c2.2.6 10.9.6 10.9.6s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5c.6-2.2.6-6.6.6-6.6s0-4.4-.6-6.6ZM13.2 20.2v-8.4l7.3 4.2-7.3 4.2Z"/>'
};

const NOMBRES_REDES = { whatsapp: "WhatsApp", facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };

function inicializarFooter() {
    // Año actual automático
    const anio = document.querySelector('#anio-actual');
    if (anio) anio.textContent = new Date().getFullYear();

    // Íconos de redes: WhatsApp siempre, los demás solo si tienen enlace
    const contenedorRedes = document.querySelector('#pie .pie-redes');
    if (contenedorRedes) {
        const enlaces = { whatsapp: `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_BOTON_FLOTANTE)}` };
        Object.entries(REDES_SOCIALES).forEach(([red, url]) => {
            if (url && url.trim() !== "" && ICONOS_REDES[red]) enlaces[red] = url.trim();
        });

        contenedorRedes.innerHTML = Object.entries(enlaces).map(([red, url]) => `
            <a href="${url}" target="_blank" rel="noopener" aria-label="${NOMBRES_REDES[red]}" title="${NOMBRES_REDES[red]}">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="20" height="20" fill="currentColor" aria-hidden="true">${ICONOS_REDES[red]}</svg>
            </a>
        `).join("");
    }

    // Enlaces de "Productos": filtran el catálogo por categoría
    document.querySelectorAll('#pie [data-categoria]').forEach(enlace => {
        enlace.addEventListener('click', () => {
            const boton = document.querySelector(`#catalogo .botones button[data-filter="${enlace.dataset.categoria}"]`);
            if (boton) boton.click();
        });
    });
}

//=======================================
//===Inicio de la aplicación===
//=======================================
function iniciarAplicacion() {
    inicializarMenu();
    inicializarBotonFlotante();
    inicializarSwiper();
    inicializarCatalogo();
    inicializarMarcas();
    inicializarCarrito();
    inicializarFormulario();
    inicializarPreguntas();
    aplicarDatosContacto();
    inicializarFooter();
}
iniciarAplicacion();
