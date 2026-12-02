// ============================================
// DATOS DEL CATÁLOGO - RA ENERGY
// Precios en soles (S/) tomados como referencia de tiendas solares
// de Perú (EcoSolar Perú, AutoSolar Perú, Panel Solar Perú y
// Solar Industries Perú) en noviembre 2026.
// Ajusta cada precio a tu precio real de venta.
//
// Campos de cada producto:
//   id          -> número único (no repetir). Cada categoría tiene su centena:
//                  kits 100-199 | paneles 200-299 | baterías 300-399
//                  controladores 400-499 | inversores 500-599 | luminarias 600-699
//                  Para un producto nuevo usa el siguiente número libre de su categoría.
//   nombre      -> nombre que se muestra en la tarjeta
//   categoria   -> kits | paneles | baterias | controladores | inversores | luminarias
//   precio      -> precio en soles, con punto decimal (ej. 1499.00)
//   unidad      -> se muestra junto al precio (ej. "S/ 1,499.00 /kit")
//   descripcion -> descripción breve (1 o 2 líneas). Opcional en kits.
//   componentes -> SOLO KITS: lista de lo que incluye, una línea por equipo.
//                  Se muestra como lista con ✓ y se envía en el pedido por WhatsApp.
//                  Ejemplo: componentes: ["2 Panel solar 200W", "1 Batería gel 100Ah 12V"],
//   usos        -> SOLO KITS: para qué equipos sirve (se muestra como "Ideal para: ...").
//   imagen      -> ruta de la foto. Por defecto usa la ilustración de su
//                  categoría; reemplázala por la foto real del producto,
//                  por ejemplo: "imagenes/productos/kit-3000w.jpg"
// ============================================

export { productos, ofertas, marcas };

const productos = [

    // =========================
    // KITS SOLARES
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 100,
        nombre: "Kit Solar Iluminación 30W 12V",
        categoria: "kits",
        precio: 430.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Iluminación LED en casas de campo, chacras y zonas sin red eléctrica.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: RA Energy (sistema de cotizaciones, KIT631)
        id: 101,
        nombre: "Kit Solar 100W",
        categoria: "kits",
        precio: 1390.00,
        unidad: "kit",
        componentes: [
            "2 Paneles solares monocristalinos monofaciales Sunshine Solar 200W",
            "1 Inversor ODM Peruvian RC 500W 12V",
            "1 Controlador PWM Solar Charge Azul 30A",
            "1 Kit de conexión",
            "1 Batería de gel Felicity 100Ah 12V"
        ],
        usos: "Luces LED, TV, laptop, radio y carga de celulares en casas de campo o como respaldo.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 102,
        nombre: "Kit Solar 300W · 600Wh/día Onda Modificada",
        categoria: "kits",
        precio: 1250.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Luces LED, TV y carga de celulares (aprox. 600 Wh al día).",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 103,
        nombre: "Kit Solar 180W · 1,080Wh/día Onda Modificada",
        categoria: "kits",
        precio: 1499.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Iluminación, TV, radio y equipos pequeños (hasta 1,080 Wh al día).",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 104,
        nombre: "Kit Solar 500Wh/día Premium Onda Pura",
        categoria: "kits",
        precio: 2260.05,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Luces, TV y laptop con energía de onda pura, limpia y estable.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 105,
        nombre: "Kit Solar 2000Wh/día Onda Pura",
        categoria: "kits",
        precio: 5000.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Frigobar, TV, licuadora y carga de celulares todos los días.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 106,
        nombre: "Kit Must Solar 3000W · 10,800Wh/día Onda Pura",
        categoria: "kits",
        precio: 6394.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Una vivienda completa: refrigeradora, lavadora, TV, iluminación y más.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 107,
        nombre: "Kit Felicity Solar 6000W con Batería de Litio",
        categoria: "kits",
        precio: 8750.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [],
        usos: "Casas aisladas de la red con alto consumo diario (12,400 Wh al día).",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 108,
        nombre: "Kit Híbrido Gospower 10kW con Litio 10kWh",
        categoria: "kits",
        precio: 13930.00,
        unidad: "kit",
        componentes: [
            "8 Paneles solares de 625W",
            "1 Inversor híbrido Gospower 10kW",
            "1 Batería de litio de 10kWh"
        ],
        usos: "Viviendas y negocios con alto consumo: refrigeradora, lavadora, bombas de agua y equipos de oficina.",
        imagen: "imagenes/categorias/kits.svg",
        alt: "Kit solar"
    },

    // =========================
    // PANELES SOLARES
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 200,
        nombre: "Panel Solar 60W 12V Monocristalino RenePV",
        categoria: "paneles",
        precio: 115.00,
        unidad: "unidad",
        descripcion: "Panel pequeño para cercos eléctricos, cámaras o cargar baterías de 12 V.",
        imagen: "imagenes/productos/panel/panel_60w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 201,
        nombre: "Panel Solar 100W 12V Monocristalino",
        categoria: "paneles",
        precio: 200.00,
        unidad: "unidad",
        descripcion: "Clásico para sistemas de 12 V: casas de campo y iluminación",
        imagen: "imagenes/productos/panel/panel_100w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 202,
        nombre: "Panel Solar 200W Monocristalino Monofacial",
        categoria: "paneles",
        precio: 295.00,
        unidad: "unidad",
        descripcion: "Más potencia para sistemas de 12 V con baterías de gel o litio.",
        imagen: "imagenes/productos/panel/panel_200w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 203,
        nombre: "Panel Solar 300W Monocristalino Monofacial",
        categoria: "paneles",
        precio: 390.00,
        unidad: "unidad",
        descripcion: "Panel de alta eficiencia para sistemas de 12 V domiciliarios.",
        imagen: "imagenes/productos/panel/panel_300w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 204,
        nombre: "Panel Solar 350W Monocristalino",
        categoria: "paneles",
        precio: 420.00,
        unidad: "unidad",
        descripcion: "Panel de alta eficiencia para sistemas de 24 V residenciales.",
        imagen: "imagenes/productos/panel/panel_350w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 205,
        nombre: "Panel Solar 450W Monocristalino Monofacial",
        categoria: "paneles",
        precio: 470.00,
        unidad: "unidad",
        descripcion: "Monofacial de alta potencia para techos y sistemas residenciales de 24 V.",
        imagen: "imagenes/productos/panel/panel_450w.jpeg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 206,
        nombre: "Panel Solar 640W Monocristalino Monofacial",
        categoria: "paneles",
        precio: 620.00,
        unidad: "unidad",
        descripcion: "Marca Jinsun con alta potencia, ideal para techos y huertos solares.",
        imagen: "imagenes/productos/panel/panel_640w.jpg",
        alt: "Panel solar"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 207,
        nombre: "Panel Solar 750W Monocristalino Bifacial Jinsun",
        categoria: "paneles",
        precio: 650.00,
        unidad: "unidad",
        descripcion: "Tecnología TOPCon N-Type de alto rendimiento para proyectos grandes.",
        imagen: "imagenes/productos/panel/panel_750w.jpeg",
        alt: "Panel solar"
    },

    // =========================
    // BATERÍAS
    // =========================
    {
        // Ref. precio: Solar Industries Perú
        id: 300,
        nombre: "Batería GEL 12V 100Ah Voltpower",
        categoria: "baterias",
        precio: 590.00,
        unidad: "unidad",
        descripcion: "Ciclo profundo y sin mantenimiento para sistemas solares de 12 V.",
        imagen: "imagenes/productos/bat/bat_100ah_voltpower.jpeg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 301,
        nombre: "Batería GEL 12V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 600.00,
        unidad: "unidad",
        descripcion: "Ciclo profundo, sin mantenimiento. Para sistemas solares de 12V o 24V.",
        imagen: "imagenes/productos/bat/bat_100ah_felicity.webp",
        alt: "Batería solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 302,
        nombre: "Batería GEL 12V 150Ah Voltpower",
        categoria: "baterias",
        precio: 870.00,
        unidad: "unidad",
        descripcion: "Batería de gel premium de ciclo profundo para uso solar diario.",
        imagen: "imagenes/productos/bat/bat_150ah_voltpowerpng.png",
        alt: "Batería solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 303,
        nombre: "Batería GEL 12V 150Ah Felicity Solar",
        categoria: "baterias",
        precio: 895.00,
        unidad: "unidad",
        descripcion: "Gran capacidad en gel para sistemas aislados con alto consumo.",
        imagen: "imagenes/productos/bat/bat_150ah_felicity.jpg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 304,
        nombre: "Batería Litio LiFePO4 12V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 1023.31,
        unidad: "unidad",
        descripcion: "1.28 kWh, liviana y de larga vida útil. Más ciclos que una de gel.",
        imagen: "imagenes/categorias/baterias.svg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 305,
        nombre: "Batería Litio LiFePO4 12V 200Ah Felicity Solar",
        categoria: "baterias",
        precio: 1423.73,
        unidad: "unidad",
        descripcion: "2.56 kWh de almacenamiento en litio para sistemas de 12 V.",
        imagen: "imagenes/categorias/baterias.svg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 306,
        nombre: "Batería Litio 25.6V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 2224.58,
        unidad: "unidad",
        descripcion: "2.56 kWh a 24 V. Ideal para inversores cargadores de 24 V.",
        imagen: "imagenes/categorias/baterias.svg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 307,
        nombre: "Batería Litio 51.2V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 3203.39,
        unidad: "unidad",
        descripcion: "5.12 kWh a 48 V para sistemas híbridos residenciales.",
        imagen: "imagenes/categorias/baterias.svg",
        alt: "Batería solar"
    },

    // =========================
    // CONTROLADORES DE CARGA
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 400,
        nombre: "Controlador PWM 30A 12/24V",
        categoria: "controladores",
        precio: 90.00,
        unidad: "unidad",
        descripcion: "Controlador económico para sistemas pequeños de 1 o 2 paneles.",
        imagen: "imagenes/productos/controlador/Controlador_PWM_30A.jpg",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: AutoSolar Perú
        id: 401,
        nombre: "Controlador MPPT 15A 12/24V LD Solar",
        categoria: "controladores",
        precio: 195.00,
        unidad: "unidad",
        descripcion: "Con pantalla LCD y detección automática de 12/24 V.",
        imagen: "imagenes/productos/controlador/controlador_15A_mppt_ldsolar.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 402,
        nombre: "Controlador MPPT 20A 75V 12/24V LD Solar",
        categoria: "controladores",
        precio: 250.00,
        unidad: "unidad",
        descripcion: "Para sistemas de hasta 20 A con baterías de 12 o 24 V.",
        imagen: "imagenes/productos/controlador/controlador_20A_mppt_ldsolar.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 403,
        nombre: "Controlador MPPT 30A 100V LD Solar",
        categoria: "controladores",
        precio: 295.00,
        unidad: "unidad",
        descripcion: "Tecnología MPPT: aprovecha más energía de tus paneles que un PWM.",
        imagen: "imagenes/productos/controlador/controlador_30A_mppt_ldsolar.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 404,
        nombre: "Controlador MPPT 40A 12/24V LD Solar",
        categoria: "controladores",
        precio: 390.00,
        unidad: "unidad",
        descripcion: "MPPT de 40 A para sistemas residenciales de 12 o 24 V.",
        imagen: "imagenes/productos/controlador/controlador_40A_mppt_ldsolar.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 405,
        nombre: "Controlador MPPT 40A 100V Peruvian RC",
        categoria: "controladores",
        precio: 350.00,
        unidad: "unidad",
        descripcion: "Admite hasta 100 V de entrada para conectar paneles en serie.",
        imagen: "imagenes/productos/controlador/controlador_40A_mppt_rc.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 406,
        nombre: "Controlador MPPT 80A 12/24/48V Peruvian RC",
        categoria: "controladores",
        precio: 620.00,
        unidad: "unidad",
        descripcion: "Multivoltaje 12/24/48 V para sistemas grandes y arreglos de paneles paralelo.",
        imagen: "imagenes/productos/controlador/controlador_80A_mppt_rc.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 407,
        nombre: "Controlador MPPT 120A Felicity Solar",
        categoria: "controladores",
        precio: 870.00,
        unidad: "unidad",
        descripcion: "Alta corriente para bancos de baterías y arreglos grandes de paneles.",
        imagen: "imagenes/categorias/controladores.svg",
        alt: "Controlador de carga"
    },

    // =========================
    // INVERSORES
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 500,
        nombre: "Inversor 500W ODP 12V/24V",
        categoria: "inversores",
        precio: 200.00,
        unidad: "unidad",
        descripcion: "Convierte los 12 o 24 V de la batería en 220 V para equipos pequeños.",
        imagen: "imagenes/productos/inversor/inversor_500w.webp",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 501,
        nombre: "Inversor 1000W ODP 12V/24V",
        categoria: "inversores",
        precio: 590.00,
        unidad: "unidad",
        descripcion: "Convierte los 12 o 24 V de la batería en 220 V para TV, laptop y luces.",
        imagen: "imagenes/productos/inversor/inversor_1000w.jpg",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 502,
        nombre: "Inversor Híbrido 2000W 24V Felicity",
        categoria: "inversores",
        precio: 1150.00,
        unidad: "unidad",
        descripcion: "2 kW con MPPT integrado. Ideal para casas de campo de 24 V.",
        imagen: "imagenes/categorias/inversores.svg",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 503,
        nombre: "Inversor Híbrido 4KW 24V Felicity",
        categoria: "inversores",
        precio: 1450.00,
        unidad: "unidad",
        descripcion: "4 kW en 24 V con entrada 60V-500Vdc para una vivienda familiar.",
        imagen: "imagenes/productos/inversor/inversor_4kw_felicity.png",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 504,
        nombre: "Inversor Híbrido 6KW 48V Gospower",
        categoria: "inversores",
        precio: 1950.00,
        unidad: "unidad",
        descripcion: "Inversor de 6 kW con controlador MPPT integrado: todo en un equipo.",
        imagen: "imagenes/productos/inversor/inversor_6kw_gospower.jpg",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 505,
        nombre: "Inversor Híbrido 12kW 48V MPPT Felicity",
        categoria: "inversores",
        precio: 3950.00,
        unidad: "unidad",
        descripcion: "12 kW para negocios y viviendas grandes con alto consumo.",
        imagen: "imagenes/productos/inversor/inversor_12kw_felicity.jpeg",
        alt: "Inversor solar"
    },

    // =========================
    // LUMINARIAS SOLARES
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 600,
        nombre: "Farola Solar 60W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 170.00,
        unidad: "unidad",
        descripcion: "Se enciende sola al anochecer y aumenta su brillo al detectar movimiento.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 601,
        nombre: "Farola Solar 90W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 220.00,
        unidad: "unidad",
        descripcion: "Para patios, cocheras y pasadizos. Sin cables ni recibo de luz.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 602,
        nombre: "Farola Solar 100W",
        categoria: "luminarias",
        precio: 230.00,
        unidad: "unidad",
        descripcion: "Panel y batería integrados. Instalación rápida en poste o pared.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 603,
        nombre: "Farola Solar 120W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 270.00,
        unidad: "unidad",
        descripcion: "Mayor cobertura para calles internas, chacras y estacionamientos.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 604,
        nombre: "Farola Solar 180W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 290.00,
        unidad: "unidad",
        descripcion: "Iluminación potente para exteriores amplios con sensor de presencia.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 605,
        nombre: "Farola Solar 200W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 330.00,
        unidad: "unidad",
        descripcion: "Ideal para alumbrado de calles, losas deportivas y condominios.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 606,
        nombre: "Farola Solar 240W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 350.00,
        unidad: "unidad",
        descripcion: "Alta potencia para grandes áreas exteriores.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 607,
        nombre: "Farola Solar 300W con Sensor de Movimiento",
        categoria: "luminarias",
        precio: 430.00,
        unidad: "unidad",
        descripcion: "La más potente de la línea para alumbrado público y privado.",
        imagen: "imagenes/categorias/luminarias.svg",
        alt: "Farola solar"
    }
];


// ===============================================================
// OFERTAS DE LA SEMANA (sección "Destacados" / carrusel)
// Cada oferta apunta a un producto del catálogo por su id.
// El precio de venta es el del producto; "precioAntes" es el precio
// regular que se muestra tachado. Deja precioAntes en 0 para no mostrarlo.
// ===============================================================

const ofertas = [
    // Ref.: EcoSolar Perú (antes S/ 14,560.00)
    { idProducto: 106, etiqueta: "Kit más vendido", precioAntes: 14560.00 },
    // precioAntes en 0: el S/ 2,400 era de otro inversor. Pon aquí tu precio regular real.
    { idProducto: 503, etiqueta: "Oferta",          precioAntes: 0 },
    // precioAntes en 0: el S/ 1,600 era de otra batería (200Ah). Pon aquí tu precio regular real.
    { idProducto: 302, etiqueta: "Oferta",          precioAntes: 0 },
    // Ref.: Solar Industries Perú (antes S/ 1,400.00)
    { idProducto: 304, etiqueta: "Litio",           precioAntes: 1400.00 },
    // Ref.: EcoSolar Perú (antes S/ 505.00)
    { idProducto: 100, etiqueta: "Ideal para el campo", precioAntes: 505.00 }
];


// ===============================================================
// MARCAS (carrusel infinito de logos, entre Catálogo y Contacto)
// Guarda cada logo en la carpeta imagenes/marcas/ con el nombre indicado.
// Si un archivo no existe, en su lugar se muestra el nombre de la marca.
// Puedes usar .png, .svg o .webp: solo cambia la extensión aquí.
// Para agregar o quitar marcas, edita esta lista.
// ===============================================================

const marcas = [
    { nombre: "Gospower",       logo: "imagenes/marcas/gospower.webp" },
    { nombre: "Victron Energy", logo: "imagenes/marcas/victron-energy.png" },
    { nombre: "LONGi",          logo: "imagenes/marcas/longi.png" },
    { nombre: "Jinko Solar",    logo: "imagenes/marcas/jinko-solar.png" },
    { nombre: "JA Solar",       logo: "imagenes/marcas/ja-solar.png" },
    { nombre: "MUST",           logo: "imagenes/marcas/must.png" },
    { nombre: "Trina Solar",    logo: "imagenes/marcas/trina-solar.png" },
    { nombre: "Growatt",        logo: "imagenes/marcas/growatt.png" },
    { nombre: "Tensite",        logo: "imagenes/marcas/tensite.webp" },
    { nombre: "Felicity Solar", logo: "imagenes/marcas/felicity.webp" },
    { nombre: "INVT",           logo: "imagenes/marcas/invt.png" },
    { nombre: "HUAWEI",         logo: "imagenes/marcas/huawei.png" },
    { nombre: "LDSOLAR",        logo: "imagenes/marcas/ld_solar.jpeg" }
];
