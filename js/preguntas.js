//===================================================
// PREGUNTAS FRECUENTES
// Para agregar, quitar o cambiar preguntas edita solo la lista "temas".
// Cada tema es una pestaña; cada pregunta se abre y cierra al hacer clic.
//===================================================
import { DATOS_CONTACTO } from "./config.js";

const temas = [
    {
        id: "paneles",
        titulo: "Paneles solares",
        preguntas: [
            {
                pregunta: "¿Cuánta energía produce un panel solar al día?",
                respuesta: "Depende de su potencia y de las horas de sol de tu zona. Como referencia, en gran parte del Perú un panel de 550W produce entre 1.8 y 2.4 kWh por día. En la sierra, con más radiación, suele rendir más que en la costa con cielo nublado."
            },
            {
                pregunta: "¿Qué diferencia hay entre un panel monocristalino y uno policristalino?",
                respuesta: "El monocristalino es más eficiente (alrededor de 20–22 %), ocupa menos espacio para la misma potencia y rinde mejor con poca luz. Hoy es el estándar del mercado; el policristalino es más antiguo y menos eficiente."
            },
            {
                pregunta: "¿Los paneles funcionan en días nublados?",
                respuesta: "Sí, pero producen menos energía. En un día muy nublado la producción puede bajar a una fracción de la normal. Por eso, en sistemas con baterías, dimensionamos pensando en tener reserva para esos días."
            },
            {
                pregunta: "¿Cuántos años dura un panel solar?",
                respuesta: "Un panel de buena calidad trabaja 25 años o más. La mayoría de fabricantes garantiza que conserve alrededor del 80 % de su potencia después de 25 años de uso."
            },
            {
                pregunta: "¿Qué mantenimiento necesitan los paneles?",
                respuesta: "Muy poco: limpiarlos con agua y un paño o escobilla suave cuando acumulen polvo (en Lima, aproximadamente cada 1 a 3 meses) y revisar que los cables y conectores estén firmes. No uses detergentes abrasivos ni hidrolavadora a alta presión."
            }
        ]
    },
    {
        id: "sistemas",
        titulo: "Baterías y sistemas",
        preguntas: [
            {
                pregunta: "¿Qué diferencia hay entre un sistema aislado, híbrido y conectado a red?",
                respuesta: "El aislado funciona solo con paneles y baterías, ideal donde no llega la red eléctrica. El conectado a red no usa baterías y reduce tu recibo de luz. El híbrido combina ambos: usa el sol, guarda energía en baterías y toma de la red cuando hace falta."
            },
            {
                pregunta: "¿Batería de gel o de litio?",
                respuesta: "La de gel cuesta menos al inicio, pero ofrece menos ciclos de carga y conviene descargarla solo hasta la mitad. La de litio (LiFePO4) cuesta más, pero dura varias veces más ciclos, se puede descargar casi por completo y pesa menos. A largo plazo el litio suele salir más económico."
            },
            {
                pregunta: "¿Para qué sirve el controlador de carga? ¿PWM o MPPT?",
                respuesta: "El controlador protege la batería regulando la carga que llega de los paneles. El PWM es económico y sirve para sistemas pequeños; el MPPT aprovecha hasta un 30 % más de energía y es la mejor opción para sistemas medianos y grandes."
            },
            {
                pregunta: "¿Cómo sé qué tamaño de sistema necesito?",
                respuesta: "Se calcula según tu consumo: qué equipos vas a conectar, su potencia y cuántas horas al día los usas. Escríbenos por WhatsApp con esa lista y te recomendamos la combinación de paneles, baterías, controlador e inversor."
            }
        ]
    },
    {
        id: "compras",
        titulo: "Compras y garantía",
        preguntas: [
            {
                pregunta: "¿Cómo hago un pedido?",
                respuesta: "¡Es muy sencillo! Selecciona los productos que deseas desde nuestro catálogo, agrégalos al carrito y haz clic en «Enviar pedido». Podrás contactarnos a través de WhatsApp o correo electrónico. Nuestro equipo te atenderá para confirmar la disponibilidad de los productos, el precio final y coordinar el método de pago y la entrega de tu pedido."
            },
            {
                pregunta: "¿Los equipos tienen garantía?",
                respuesta: "¡Por supuesto! Todos nuestros equipos cuentan con doble respaldo: la garantía otorgada directamente por el fabricante, según la marca y el tipo de equipo, y una garantía adicional de 6 meses por parte de nuestra tienda. Así podrás realizar tu compra con mayor tranquilidad y confianza."
            },
            {
                pregunta: "¿Hacen envíos a provincias?",
                respuesta: "¡Sí, realizamos envíos a todo el Perú! Trabajamos para que tus equipos lleguen de manera segura hasta tu ciudad. Escríbenos por WhatsApp, indícanos tu ubicación y te brindaremos información sobre las opciones de envío disponibles y sus respectivos costos."
            },
            {
                pregunta: "¿Dónde puedo ver los productos?",
                respuesta: `Puedes visitarnos en ${DATOS_CONTACTO.direccion}, o pedirnos fotos y fichas técnicas por WhatsApp.`
            }
        ]
    }
];

//----------------------------------------------------
// Dibuja las pestañas y las preguntas
//----------------------------------------------------
export function inicializarPreguntas() {
    const contenedorPestanas = document.querySelector('#preguntas .preguntas-pestanas');
    const contenedorLista = document.querySelector('#preguntas .preguntas-lista');
    if (!contenedorPestanas || !contenedorLista || temas.length === 0) return;

    contenedorPestanas.innerHTML = temas.map((tema, i) => `
        <button type="button" role="tab" class="pestana${i === 0 ? " activa" : ""}"
                id="pestana-${tema.id}" aria-controls="panel-${tema.id}"
                aria-selected="${i === 0}" data-tema="${tema.id}">${tema.titulo}</button>
    `).join("");

    contenedorLista.innerHTML = temas.map((tema, i) => `
        <div class="preguntas-panel" role="tabpanel" id="panel-${tema.id}"
             aria-labelledby="pestana-${tema.id}"${i === 0 ? "" : " hidden"}>
            ${tema.preguntas.map(item => `
                <details class="pregunta">
                    <summary>
                        <span>${item.pregunta}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <p>${item.respuesta}</p>
                </details>
            `).join("")}
        </div>
    `).join("");

    // Cambiar de pestaña
    contenedorPestanas.addEventListener('click', evento => {
        const boton = evento.target.closest('.pestana');
        if (!boton) return;

        contenedorPestanas.querySelectorAll('.pestana').forEach(b => {
            const activa = b === boton;
            b.classList.toggle('activa', activa);
            b.setAttribute('aria-selected', String(activa));
        });
        contenedorLista.querySelectorAll('.preguntas-panel').forEach(panel => {
            panel.hidden = panel.id !== `panel-${boton.dataset.tema}`;
        });
    });

    // Solo una pregunta abierta a la vez
    contenedorLista.addEventListener('toggle', evento => {
        const abierta = evento.target;
        if (!abierta.open) return;
        contenedorLista.querySelectorAll('details.pregunta[open]').forEach(d => {
            if (d !== abierta) d.open = false;
        });
    }, true);
}
