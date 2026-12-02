//===================================================
// Configuración general del sitio
// Cambia aquí los datos y se actualizan en todo el sitio
// (botón flotante, carrito, formulario, sección contacto y footer).
//===================================================

// Número de WhatsApp: código de país (51) + número, solo dígitos, sin "+" ni espacios
export const NUMERO_WHATSAPP = "51988354566";

// Nombre del negocio que aparece en los mensajes de WhatsApp
export const NOMBRE_NEGOCIO = "RA Energy";

// Mensaje inicial del botón flotante de WhatsApp
export const MENSAJE_BOTON_FLOTANTE = "Hola RA Energy, quisiera información sobre sus productos de energía solar.";

// Datos de contacto que se muestran en "Contáctanos" y en el footer
export const DATOS_CONTACTO = {
    telefonoVisible: "+51 988 354 566",
    email: "ronny.auccapina@tecsup.edu.pe",
    direccion: "Galería Bellota II, Stand 276 – Av. Argentina c/n Jr. Ascope 276, Lima"
};

// Redes sociales del footer: pega el enlace completo de tu página.
// Si lo dejas vacío (""), ese ícono no aparece. WhatsApp siempre se muestra.
export const REDES_SOCIALES = {
    facebook: "",   // ej. "https://www.facebook.com/raenergy"
    instagram: "",  // ej. "https://www.instagram.com/raenergy"
    tiktok: "",     // ej. "https://www.tiktok.com/@raenergy"
    youtube: ""     // ej. "https://www.youtube.com/@raenergy"
};


// ===== WEB3FORMS (envío del formulario por correo) =====
// Pega aquí la "Access Key" que Web3Forms te envía a tu correo.
// Es segura en la página: solo sirve para enviarte mensajes a TU correo.
// Si la dejas vacía, el botón "Enviar por correo" muestra un aviso.
export const WEB3FORMS_ACCESS_KEY = "705ed4e9-3660-48b2-9a53-6a9f8df940f0";

// Asunto y remitente con que llegan las consultas a tu bandeja
export const ASUNTO_CORREO = "Nueva consulta desde la web - RA Energy";
export const NOMBRE_REMITENTE = "Web RA Energy";
