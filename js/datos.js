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
        id: 101,
        nombre: "Kit Solar Inicial 200W ",
        categoria: "kits",
        precio: 1250.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "1 Panel solar de 200W",
            "1 Controlador PWM 30A",
            "1 Inversor 500W 12V",
            "1 Batería 65Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Iluminación en casas de campo, chacras y zonas sin red eléctrica.",
        imagen: "imagenes/productos/kits/1.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: RA Energy (sistema de cotizaciones, KIT631)
        id: 102,
        nombre: "Kit Solar 300W Básico",
        categoria: "kits",
        precio: 1600.00,
        unidad: "kit",
        componentes: [
            "1 Panel solar monocristalinos monofaciales 300W",
            "1 Inversor Peruvian RC 200W 12V",
            "1 Controlador MPPT 20A",
            "1 Batería de gel 100Ah 12V",
            "1 Kit de conexión"
            
        ],
        usos: "Luces LED, TV, radio y carga de celulares en casas de campo o como respaldo.",
        imagen: "imagenes/productos/kits/2.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 103,
        nombre: "Kit Solar 350W· 1000Wh/día ",
        categoria: "kits",
        precio: 1700.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "1 Panel solar monocristalinos monofaciales 350W",
            "1 Inversor Peruvian RC 1000W 12V",
            "1 Controlador MPPT 20A",
            "1 Batería de gel 100Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Luces LED, TV , carga de celulares, modem wi-fi y laptop (aprox. 700 Wh al día).",
        imagen: "imagenes/productos/kits/3.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 104,
        nombre: "Kit Solar 350W Plus",
        categoria: "kits",
        precio: 2000.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes:[
            "1 Panel solar monocristalinos monofaciales 350W",
            "1 Inversor Peruvian RC 2000W 12V",
            "1 Controlador MPPT 20A",
            "1 Batería de gel 150Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Iluminación, TV, radio y equipos pequeños (hasta 1,080 Wh al día).",
        imagen: "imagenes/productos/kits/4.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 105,
        nombre: "Kit Solar 450W Premium Onda Pura",
        categoria: "kits",
        precio: 2050.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "1 Panel solar monocristalinos monofacial 450W",
            "1 Inversor Onda Pura 2000W 12V",
            "1 Controlador MPPT 20A",
            "1 Batería de gel 150Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Luces, TV y laptop con energía de onda pura, limpia y estable.",
        imagen: "imagenes/productos/kits/5.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: Panel Solar Perú
        id: 106,
        nombre: "Kit Solar 450W Pro 2000Wh/día Onda Pura",
        categoria: "kits",
        precio: 3400.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "2 Paneles solares monocristalinos monofaciales 450W",
            "1 Controlador MPPT 30A",
            "1 Inversor Onda Pura 2000W 24V",
            "2 Baterías de gel 100Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Una vivienda completa: refrigeradora, lavadora, TV, iluminación y más.",
        imagen: "imagenes/productos/kits/6.png",
        alt: "Kit solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 107,
        nombre: "Kit Solar 640W Básico",
        categoria: "kits",
        precio: 2700.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "1 Panel solar monocristalinos monofacial 640W",
            "1 Controlador MPPT 20A",
            "1 Inversor Onda Pura 2000W 24V",
            "2 Baterías de gel 100Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Frigobar, TV, licuadora y carga de celulares todos los días.",
        imagen: "imagenes/productos/kits/7.png",
        alt: "Kit solar"
    },
 {
        // Ref. precio: EcoSolar Perú
        id: 108,
        nombre: "Kit Solar 640W Ultra",
        categoria: "kits",
        precio: 4400.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "2 Paneles solares monocristalinos monofaciales 640W",
            "1 Controlador MPPT 30A",
            "1 Inversor Onda Pura 3000W 24V",
            "2 Baterías de gel 150Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Una vivienda completa: refrigeradora, laptop, TV, iluminación y más.",
        imagen: "imagenes/productos/kits/8.png",
        alt: "Kit solar"
    },

     {
        // Ref. precio: EcoSolar Perú
        id: 109,
        nombre: "Kit Solar 640W Omega",
        categoria: "kits",
        precio: 6520.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "4 Paneles solares monocristalinos  640W",
            "1 Inversor Híbrido 4KW 24V",
            "2 Baterías de gel 200Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Una vivienda completa: refrigeradora, laptop, TV, iluminación,bomba agua 1.5HP y más.",
        imagen: "imagenes/productos/kits/9.png",
        alt: "Kit solar"
    },

    {
        // Ref. precio: EcoSolar Perú
        id: 110,
        nombre: "Kit Felicity Solar 6KW Prime",
        categoria: "kits",
        precio: 9800.00,
        unidad: "kit",
        // COMPLETAR: escribe aquí lo que incluye este kit, una línea por equipo
        componentes: [
            "4 Paneles solares monocristalinos  750W",
            "1 Inversor Híbrido 6KW 48V",
            "4 Baterías de gel 200Ah 12V",
            "1 Kit de conexión"
        ],
        usos: "Casas aisladas de la red con alto consumo diario (12,400 Wh al día).",
        imagen: "imagenes/productos/kits/10.png",
        alt: "Kit solar"
    },

    {
        // Ref. precio: Panel Solar Perú
        id: 111,
        nombre: "Kit Híbrido Gospower 12kW Prime",
        categoria: "kits",
        precio: 13200.00,
        unidad: "kit",
        componentes: [
            "6 Paneles solares Monocristalinos de 640W",
            "1 Inversor híbrido Gospower 12kW 48V",
            "4 Baterías de Gel de 200Ah",
            "1 Kit de conexión"
        ],
        usos: "Viviendas y negocios con alto consumo: refrigeradora, lavadora, bombas de agua y equipos de oficina.",
        imagen: "imagenes/productos/kits/11.png",
        alt: "Kit solar"
    },
       {
        // Ref. precio: Panel Solar Perú
        id: 112,
        nombre: "Kit Híbrido Gospower 12kW con bateria Litio 18kW",
        categoria: "kits",
        precio: 19550.00,
        unidad: "kit",
        componentes: [
            "12 Paneles solares Monocristalinos de 630W",
            "1 Inversor híbrido Gospower 12kW",
            "1 Batería de litio de 350Ah-51V",
            "1 Kit de conexión"
        ],
        usos: "Viviendas y negocios con alto consumo: refrigeradora, lavadora, bombas de agua, equipos de oficina o industriales.",
        imagen: "imagenes/productos/kits/12.png",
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
        nombre: "Batería AGM 12V 65Ah ",
        categoria: "baterias",
        precio: 450.00,
        unidad: "unidad",
        descripcion: "Adecuado para UPS / EPS, telecomunicaciones, redes eléctricas, equipos médicos, iluminación de emergencia y aplicaciones de sistemas de seguridad..",
        imagen: "imagenes/productos/bat/bat_65ah_km.jpeg",
        alt: "Batería solar"
    },
    
    {
        // Ref. precio: Solar Industries Perú
        id: 301,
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
        id: 302,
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
        id: 303,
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
        id: 304,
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
        id: 305,
        nombre: "Batería GEL 12V 200Ah Felicity Solar",
        categoria: "baterias",
        precio: 1190.00,
        unidad: "unidad",
        descripcion: "2.56 kWh de almacenamiento para sistemas de 12 V.1.28 kWh, liviana y de larga vida útil. Más ciclos que una de gel.",
        imagen: "imagenes/productos/bat/bat_200ah_felicity.jpeg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 306,
        nombre: "Batería Gel 12V 300Ah ",
        categoria: "baterias",
        precio: 1450.00,
        unidad: "unidad",
        descripcion: "Gran capacidad en gel para sistemas aislados con alto consumo(3.6 kWh).",
        imagen: "imagenes/productos/bat/bat_300ah_gel.webp",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 307,
        nombre: "Batería Litio 25.6V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 2600.00,
        unidad: "unidad",
        descripcion: "2.56 kWh a 24 V. Ideal para inversores cargadores de 24 V.",
        imagen: "imagenes/productos/bat/bat_24v_100ah_felicity_litio.jpg",
        alt: "Batería solar"
    },
    {
        // Ref. precio: Solar Industries Perú
        id: 308,
        nombre: "Batería Litio 51.2V 100Ah Felicity Solar",
        categoria: "baterias",
        precio: 3550.00,
        unidad: "unidad",
        descripcion: "5.12 kWh a 48 V para sistemas híbridos residenciales,puede durar hasta 6000 ciclos.",
        imagen: "imagenes/productos/bat/bat_48V_100ah_litio_felicity.webp",
        alt: "Batería solar"
    },

      {
        // Ref. precio: Solar Industries Perú
        id: 309,
        nombre: "Batería Litio LiFePO4 51.2V 200Ah ",
        categoria: "baterias",
        precio: 5700.00,
        unidad: "unidad",
        descripcion: "Bateria con pantalla táctil integrada, diseñada para sistemas solares residenciales, comerciales y aplicaciones industriales exigentes",
        imagen: "imagenes/productos/bat/bat_48V_200ah_litio_gospower.webp",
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
        descripcion: "Multivoltaje 12/24/48 V para sistemas grandes y arreglos de grandes paneles.",
        imagen: "imagenes/productos/controlador/controlador_80A_mppt_rc.webp",
        alt: "Controlador de carga"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 407,
        nombre: "Controlador e Carga LD Solar 30A 12/24V",
        categoria: "controladores",
        precio: 130.00,
        unidad: "unidad",
        descripcion:"Uno de los modelos con mejores funciones y relación calidad-precio,puede emplearlo en sistemas de 12 o de 24V.",
       // descripcion: "Alta corriente para bancos de baterías y arreglos grandes de paneles.",
        imagen: "imagenes/productos/controlador/controlador_30A_pwm_ldsolar.webp",
        alt: "Controlador de carga"
    },

    // =========================
    // INVERSORES
    // =========================
     {
        // Ref. precio: EcoSolar Perú
        id: 499,
        nombre: "Inversor 300W ODM 12V",
        categoria: "inversores",
        precio: 160.00,
        unidad: "unidad",
        descripcion: "Convierte los 12V de la batería en 220 V para equipos pequeños.",
        imagen: "imagenes/productos/inversor/inversor_300w_odm.jpeg",
        alt: "Inversor solar"
    },
    
    {
        // Ref. precio: EcoSolar Perú
        id: 500,
        nombre: "Inversor 500W 12V",
        categoria: "inversores",
        precio: 180.00,
        unidad: "unidad",
        descripcion: "Convierte los 12V de la batería en 220 V para equipos pequeños.",
        imagen: "imagenes/productos/inversor/inversor_500w.webp",
        alt: "Inversor solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 501,
        nombre: "Inversor 1000W ODP 12V/24V",
        categoria: "inversores",
        precio: 350.00,
        unidad: "unidad",
        descripcion: "Inversor multiuso de onda senoidal pura con una potencia máxima de 1000W, ideal para trabajar con baterías con una tensión de 12V.",
        imagen: "imagenes/productos/inversor/inversor_1000w_odp.jpeg",
        alt: "Inversor solar"
    },

     {
        // Ref. precio: EcoSolar Perú
        id: 502,
        nombre: "Inversor 2000W ODP 12V/24V",
        categoria: "inversores",
        precio: 650.00,
        unidad: "unidad",
        descripcion: "diseñado para convertir corriente (DC)  a corriente alterna (AC) de 220V/230V con una onda sinusoidal pura, ideal para equipos electrónicos sensible.",
        imagen: "imagenes/productos/inversor/inversor_2000w_odp.webp",
        alt: "Inversor solar"
    },

    {
        // Ref. precio: EcoSolar Perú
        id: 503,
        nombre: "Inversor 3000W ODP 12V/24V",
        categoria: "inversores",
        precio: 790.00,
        unidad: "unidad",
        descripcion: "Convertidor de corriente continua (DC) de 12/24VDC a corriente alterna (AC) de 220V, generando una onda senoidal pura para alimentar electrodomésticos y equipos sensibles..",
        imagen: "imagenes/productos/inversor/inversor_3000w_odp.jpeg",
        alt: "Inversor solar"
    },

    {
        // Ref. precio: EcoSolar Perú
        id: 502,
        nombre: "Inversor Híbrido 2KW 24V Felicity",
        categoria: "inversores",
        precio: 1150.00,
        unidad: "unidad",
        descripcion: "2 kW con MPPT integrado. Ideal para casas de campo de 24 V.",
        imagen: "imagenes/productos/inversor/inversor_24v_2kw_felicity.png",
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
        imagen: "imagenes/productos/inversor/inversor_24v_4kw_felicity.png",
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
        imagen: "imagenes/productos/inversor/inversor_48v_6kw_gosspower.png",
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
        imagen: "imagenes/productos/inversor/inversor_48v_12kw_felicity.webp",
        alt: "Inversor solar"
    },

    // =========================
    // LUMINARIAS SOLARES
    // =========================
    {
        // Ref. precio: EcoSolar Perú
        id: 600,
        nombre: "Reflector Solar 300W CN-L3916T-3 ",
        categoria: "luminarias",
        precio: 160.00,
        unidad: "unidad",
        descripcion: "Se enciende sola al anochecer y aumenta su brillo al detectar movimiento.",
        imagen: "imagenes/productos/luminaria/REFLECTOR SOLAR CN-L3916T-3 CAFINI 300W.webp",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 601,
        nombre: "Reflector Solar CN-L3944 CAFINI",
        categoria: "luminarias",
        precio: 320.00,
        unidad: "unidad",
        descripcion: "1200 w Para patios, cocheras y pasadizos. Sin cables ni recibo de luz.",
        imagen: "imagenes/productos/luminaria/CN-L3944.jpeg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 602,
        nombre: "Pastoral Solar CN-L2015T 1000W",
        categoria: "luminarias",
        precio: 290.00,
        unidad: "unidad",
        descripcion: "Panel y batería integrados. Instalación rápida en poste o pared.",
        imagen: "imagenes/productos/luminaria/CN-L2015T.jpeg",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 603,
        nombre: "Pastoral Solar  CN-L2040T10",
        categoria: "luminarias",
        precio: 310.00,
        unidad: "unidad",
        descripcion: "Mayor cobertura 2000 w para calles internas, chacras y estacionamientos.",
        imagen: "imagenes/productos/luminaria/CN-L2040T10.webp",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 604,
        nombre: "Pastoral Solar Solarextrem 400W",
        categoria: "luminarias",
        precio: 360.00,
        unidad: "unidad",
        descripcion: "Iluminación potente para exteriores amplios con sensor de presencia.",
        imagen: "imagenes/productos/luminaria/Pastoral_Solar_Solarextrem_400W.webp",
        alt: "Farola solar"
    },
    {
        // Ref. precio: EcoSolar Perú
        id: 605,
        nombre: "PASTORAL SE-71100KD SOLAREXTREM 1000W",
        categoria: "luminarias",
        precio: 520.00,
        unidad: "unidad",
        descripcion: "Ideal para alumbrado de calles, losas deportivas y condominios de 300 a 400 m2.",
        imagen: "imagenes/productos/luminaria/PASTORAL_SE-71100KD_SOLAREXTREM_1000W.webp",
        alt: "Farola solar"
    },
    /*{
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
        */
];


// ===============================================================
// OFERTAS DE LA SEMANA (sección "Destacados" / carrusel)
// Cada oferta apunta a un producto del catálogo por su id.
// El precio de venta es el del producto; "precioAntes" es el precio
// regular que se muestra tachado. Deja precioAntes en 0 para no mostrarlo.
// ===============================================================

const ofertas = [
    // Ref.: EcoSolar Perú (antes S/ 14,560.00)
    { idProducto: 106, etiqueta: "Kit más vendido", precioAntes: 3700.00 },
    // precioAntes en 0: el S/ 2,400 era de otro inversor. Pon aquí tu precio regular real.
    { idProducto: 503, etiqueta: "Oferta",          precioAntes: 1550 },
    // precioAntes en 0: el S/ 1,600 era de otra batería (200Ah). Pon aquí tu precio regular real.
    { idProducto: 302, etiqueta: "Oferta",          precioAntes: 600 },
    // Ref.: Solar Industries Perú (antes S/ 1,400.00)
    { idProducto: 304, etiqueta: "Litio",           precioAntes: 950.00 },
    // Ref.: EcoSolar Perú (antes S/ 505.00)
    { idProducto: 105, etiqueta: "Ideal para el campo", precioAntes: 2300.00 }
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