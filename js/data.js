/**
 * ============================================================================
 * DATOS DEL PORTAFOLIO — OSVALDO AGUILAR MORENO
 * ============================================================================
 * Aquí puedes editar fácilmente tus textos, enlaces de recorridos 360°,
 * rutas de tus fotos, videos y certificados.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "OSVALDO",
    lastName: "AGUILAR MORENO",
    fullName: "OSVALDO AGUILAR MORENO",
    role: "Diseño Digital | Soluciones Web | Marketing Digital, Automatización y Fotografía",
    location: "Cuernavaca, Morelos",
    phone: "7771821286",
    email: "osvaldoaguilar1251@gmail.com",
    portfolioUrl: "[Portafolio]",
    englishLevel: "Inglés — Nivel B2 (Intermedio - Avanzado)",
    bio: "Soy estudiante de Diseño Digital y Producción Audiovisual con experiencia práctica creando sitios web, gestionando marketing digital, posicionamiento SEO local y automatizando tareas con inteligencia artificial. También me dedico a la fotografía de eventos, retrato y creación de recorridos virtuales en 360°. Me gusta combinar el diseño visual con herramientas tecnológicas para ayudar a que los negocios se vean mejor en internet, atraigan más clientes y ahorren tiempo en su operación diaria."
  },

  education: [
    {
      institution: "Universidad Tecnológica Emiliano Zapata (UTEZ)",
      degree: "Diseño Digital y Producción Audiovisual",
      period: "[Grado académico y periodo correspondiente]"
    },
    {
      institution: "Colegio de Bachilleres Plantel 01 (COBAEM 01)",
      degree: "Físico-Matemático con especialidad en Contabilidad",
      period: "Egresado"
    }
  ],

  experience: [
    {
      id: "backyou",
      title: "BackYou | Diseño Digital y Soluciones Digitales",
      subtitle: "Cuentas de restaurantes y negocios en Estados Unidos",
      period: "[Periodo]",
      description:
        "Colaboro en la creación y administración de soluciones digitales para negocios y restaurantes en Estados Unidos, encargándome tanto de su imagen y sitios web como de su posicionamiento local y la automatización de su atención y seguimiento comercial.",
      items: [
        "Administración de seis cuentas de restaurantes en Estados Unidos.",
        "Gestión y actualización de perfiles empresariales en Google Business Profile y Tripadvisor.",
        "Administración de plataformas de reservaciones y presencia digital, incluyendo OpenTable.",
        "Implementación y actualización de sitios web mediante Popmenu, plataforma de gestión restaurantera.",
        "Automatización del seguimiento de reseñas de Google mediante Make.",
        "Gestión de canales de YouTube y publicación de contenido audiovisual.",
        "Actualización de publicaciones, novedades, promociones y anuncios en perfiles de Google Business Profile.",
        "Aplicación de estrategias de SEO local y posicionamiento digital.",
        "Gestión de clientes y procesos comerciales mediante Kommo CRM.",
        "Implementación de chatbots, automatizaciones y flujos de trabajo con n8n y Make.",
        "Integración de herramientas de inteligencia artificial y servicios externos.",
        "Creación de materiales gráficos y contenido digital para campañas comerciales."
      ]
    },
    {
      id: "freelance-foto",
      title: "Fotógrafo Freelance | Eventos Sociales y Sesiones de Retrato",
      subtitle: "Fotografía independiente y producción visual · Cuernavaca, Morelos",
      period: "2020 — Actualidad",
      description:
        "Trabajo de forma independiente desde 2020 realizando cobertura fotográfica para distintos tipos de eventos sociales, sesiones de retrato personal y fotografía comercial, cuidando desde la iluminación y dirección en sesión hasta la edición y entrega final.",
      items: [
        "Cobertura fotográfica de eventos sociales (bodas, XV años, graduaciones, reuniones familiares y eventos privados).",
        "Planeación y dirección de sesiones de retrato en exterior, locación e interiores.",
        "Selección, revelado digital, corrección de color y retoque fotográfico en Adobe Lightroom, Photoshop y Affinity.",
        "Captura y preparación de fotografías esféricas para recorridos virtuales en 360° de negocios y espacios."
      ]
    }
  ],

  projects: [
    // ========================================================================
    // PÁGINAS WEB (5)
    // ========================================================================
    {
      id: "web-colegio-goldenwoods",
      group: "web",
      categoryLabel: "Página Web · Educación",
      title: "Colegio GoldenWoods",
      client: "Colegio GoldenWoods",
      period: "Desarrollo Web",
      shortDescription:
        "Sitio web institucional para el Colegio GoldenWoods con oferta académica, admisiones, galería y contacto directo para padres de familia.",
      fullDescription:
        "Diseño y desarrollo del sitio web oficial para el Colegio GoldenWoods. Se estructuró una navegación clara para presentar los niveles educativos, modelo académico, actividades escolares y proceso de admisiones, optimizado para consulta desde dispositivos móviles.",
      highlights: [
        "Diseño institucional limpio y adaptable a dispositivos móviles.",
        "Secciones claras de oferta académica, admisiones e información escolar.",
        "Formulario de contacto y solicitud de informes para padres de familia.",
        "Optimización visual y de velocidad de carga."
      ],
      tools: ["Diseño Web", "HTML / CSS / JS", "Diseño Responsivo", "SEO Local"],
      media: [
        {
          type: "image",
          title: "Portada y navegación de Colegio GoldenWoods",
          caption: "Interfaz principal enfocada en comunicar la propuesta educativa del colegio.",
          sceneTheme: "web-dashboard",
          badge: "Página Web",
          imageUrl: ""
        },
        {
          type: "image",
          title: "Sección de admisiones y contacto",
          caption: "Estructura diseñada para facilitar el registro y solicitud de información.",
          sceneTheme: "reservations-flow",
          badge: "UX / UI",
          imageUrl: ""
        }
      ]
    },
    {
      id: "web-el-chambeador",
      group: "web",
      categoryLabel: "Página Web · Marca Personal",
      title: "Página para Influencer \"El Chambeador\"",
      client: "El Chambeador · Creador de Contenido",
      period: "Desarrollo Web",
      shortDescription:
        "Sitio web de marca personal para el influencer El Chambeador, centralizando contenido, colaboraciones comerciales y redes sociales.",
      fullDescription:
        "Desarrollo de una página web enfocada en la identidad y estilo del influencer El Chambeador. Permite a seguidores y marcas conocer su contenido, consultar su media kit o propuestas de colaboración y acceder directamente a sus plataformas sociales.",
      highlights: [
        "Identidad visual alineada con el estilo y tono del creador.",
        "Integración de enlaces directos a redes sociales y contenido destacado.",
        "Sección de contacto orientada a marcas y colaboraciones.",
        "Diseño dinámico y optimizado para tráfico desde celular."
      ],
      tools: ["Diseño Web", "UI / UX", "Branding Digital", "Diseño Responsivo"],
      media: [
        {
          type: "image",
          title: "Sitio web de marca personal — El Chambeador",
          caption: "Presentación visual de perfil, redes y colaboraciones comerciales.",
          sceneTheme: "graphic-campaign",
          badge: "Marca Personal",
          imageUrl: ""
        },
        {
          type: "image",
          title: "Enlace a plataformas y contacto",
          caption: "Acceso rápido para seguidores y patrocinadores desde cualquier dispositivo.",
          sceneTheme: "web-dashboard",
          badge: "Social Hub",
          imageUrl: ""
        }
      ]
    },
    {
      id: "web-psicologo",
      group: "web",
      categoryLabel: "Página Web · Salud y Bienestar",
      title: "Página Web para Psicólogo",
      client: "Consultorio Psicológico",
      period: "Desarrollo Web",
      shortDescription:
        "Sitio web profesional para consulta psicológica, enfocado en transmitir confianza, detallar servicios terapéuticos y agendar citas.",
      fullDescription:
        "Creación de un sitio web profesional para servicios de psicología clínica. La arquitectura y paleta visual se diseñaron para transmitir calma, cercanía y profesionalismo, facilitando que los pacientes conozcan las modalidades de terapia presencial o en línea y soliciten su cita.",
      highlights: [
        "Diseño sereno, empático y enfocado en la confianza del paciente.",
        "Presentación clara de especialidades, modalidades y preguntas frecuentes.",
        "Botón y formulario directo para agendar consulta.",
        "Optimización para búsquedas locales en Google."
      ],
      tools: ["Diseño Web", "UX / UI", "SEO Local", "Diseño Responsivo"],
      media: [
        {
          type: "image",
          title: "Diseño web para consultorio psicológico",
          caption: "Estructura clara para presentar servicios terapéuticos y agendar citas.",
          sceneTheme: "web-dashboard",
          badge: "Salud & Bienestar",
          imageUrl: ""
        },
        {
          type: "image",
          title: "Flujo de agendamiento y contacto",
          caption: "Canales directos para atención presencial y en línea.",
          sceneTheme: "reservations-flow",
          badge: "Conversión",
          imageUrl: ""
        }
      ]
    },
    {
      id: "web-agencia-viajes",
      group: "web",
      categoryLabel: "Página Web · Turismo",
      title: "Página Web para Agencia de Viajes",
      client: "Agencia de Viajes",
      period: "Desarrollo Web",
      shortDescription:
        "Sitio web turístico diseñado para exhibir paquetes vacacionales, destinos destacados y cotizaciones rápidas de viaje.",
      fullDescription:
        "Desarrollo de plataforma web para agencia de viajes orientada a inspirar al visitante y convertir consultas en reservaciones. Incluye catálogo visual de destinos, detalles de paquetes turísticos y canales de cotización inmediata.",
      highlights: [
        "Catálogo visual de destinos, tours y paquetes vacacionales.",
        "Estructura enfocada en conversión y solicitud rápida de cotizaciones.",
        "Diseño atractivo y adaptable a teléfonos móviles.",
        "Jerarquía clara para promociones y temporadas."
      ],
      tools: ["Diseño Web", "UI / UX", "Catálogo Digital", "Diseño Responsivo"],
      media: [
        {
          type: "image",
          title: "Escaparate de destinos y paquetes",
          caption: "Presentación visual de experiencias turísticas y promociones.",
          sceneTheme: "supabase-ecommerce",
          badge: "Turismo",
          imageUrl: ""
        },
        {
          type: "image",
          title: "Cotización y contacto directo",
          caption: "Formulario optimizado para captar solicitudes de viaje.",
          sceneTheme: "reservations-flow",
          badge: "Cotizaciones",
          imageUrl: ""
        }
      ]
    },
    {
      id: "web-institucion",
      group: "web",
      categoryLabel: "Página Web · Institucional",
      title: "Página Web para una Institución",
      client: "Proyecto Institucional",
      period: "Desarrollo Web",
      shortDescription:
        "Portal web institucional diseñado para comunicar misión, programas, avisos oficiales y canales de atención ciudadana o estudiantil.",
      fullDescription:
        "Diseño e implementación de sitio web institucional con estructura formal y accesible. Permite consultar programas, comunicados, directorio y formularios de atención, garantizando orden informativo y facilidad de navegación.",
      highlights: [
        "Arquitectura de información clara para trámites, programas y avisos.",
        "Diseño sobrio, accesible y compatible con escritorio y móvil.",
        "Sección de comunicados y contacto institucional.",
        "Optimización de rendimiento y estructura semántica."
      ],
      tools: ["Diseño Web", "Arquitectura de Información", "HTML / CSS / JS", "Accesibilidad"],
      media: [
        {
          type: "image",
          title: "Portal web institucional",
          caption: "Estructura ordenada para programas, avisos y atención.",
          sceneTheme: "web-dashboard",
          badge: "Institucional",
          imageUrl: ""
        },
        {
          type: "image",
          title: "Módulos informativos y contacto",
          caption: "Acceso directo a secciones clave de la institución.",
          sceneTheme: "seo-analytics",
          badge: "Portal Web",
          imageUrl: ""
        }
      ]
    },

    // ========================================================================
    // AUTOMATIZACIONES Y BOTS (4)
    // ========================================================================
    {
      id: "auto-resenas-google-maps",
      group: "automatizaciones",
      categoryLabel: "Automatización · Google Maps",
      title: "Automatización de Reseñas en Google Maps",
      client: "Negocios Locales y Restaurantes",
      period: "Automatización",
      shortDescription:
        "Flujo automatizado para monitorear nuevas reseñas en Google Maps / Google Business Profile y gestionar su seguimiento y respuesta.",
      fullDescription:
        "Implementación de una automatización conectada a Google Business Profile para detectar en tiempo real las reseñas recibidas en Google Maps, clasificarlas, generar propuestas de respuesta con IA y notificar al equipo responsable.",
      highlights: [
        "Detección automática de nuevas reseñas en Google Maps.",
        "Clasificación de comentarios positivos y alertas en reseñas negativas.",
        "Borradores o respuestas asistidas con inteligencia artificial.",
        "Registro ordenado para seguimiento de reputación local."
      ],
      tools: ["Make", "n8n", "Google Business Profile", "Inteligencia Artificial"],
      media: [
        {
          type: "image",
          title: "Flujo de monitoreo de reseñas en Google Maps",
          caption: "Detección, análisis y seguimiento automático de opiniones de clientes.",
          sceneTheme: "workflow-nodes",
          badge: "Google Maps",
          imageUrl: ""
        }
      ]
    },
    {
      id: "auto-pasteleria-helen",
      group: "automatizaciones",
      categoryLabel: "Automatización · Fidelización",
      title: "Promociones de Cumpleaños — Pastelería Helen",
      client: "Pastelería Helen",
      period: "Automatización",
      shortDescription:
        "Automatización de formulario de registro para enviar promociones personalizadas automáticamente durante el mes de cumpleaños de cada cliente.",
      fullDescription:
        "Sistema automatizado desarrollado para Pastelería Helen. Los clientes se registran mediante un formulario web con su fecha de nacimiento y datos de contacto; la automatización almacena el registro y dispara el envío programado de promociones especiales durante el mes de su cumpleaños.",
      highlights: [
        "Captura automática de clientes desde formulario de registro.",
        "Validación y segmentación por mes de cumpleaños.",
        "Envío automático de promociones y cupones personalizados.",
        "Incremento en recurrencia de clientes sin gestión manual."
      ],
      tools: ["Formulario Web", "Make / n8n", "Automatización de Marketing", "Base de Datos"],
      media: [
        {
          type: "image",
          title: "Flujo de registro y envío de promociones — Pastelería Helen",
          caption: "Segmentación automática por mes de cumpleaños para fidelización de clientes.",
          sceneTheme: "crm-pipeline",
          badge: "Pastelería Helen",
          imageUrl: ""
        }
      ]
    },
    {
      id: "auto-formularios-kommo-n8n",
      group: "automatizaciones",
      categoryLabel: "Automatización · CRM & n8n",
      title: "Conexión de Formularios Web con Kommo CRM mediante n8n",
      client: "Integración Comercial",
      period: "Automatización",
      shortDescription:
        "Integración mediante n8n para recibir leads desde formularios web y crear o actualizar automáticamente contactos y embudos en Kommo CRM.",
      fullDescription:
        "Flujo de integración construido en n8n que conecta formularios web mediante webhooks directamente con la API de Kommo CRM. Cada solicitud recibida crea el contacto, asigna etiquetas, genera el lead en la etapa correcta del embudo y notifica al asesor.",
      highlights: [
        "Recepción instantánea de formularios web vía Webhook en n8n.",
        "Creación y actualización automática de leads y contactos en Kommo CRM.",
        "Asignación automática de etiquetas y etapa inicial en el pipeline.",
        "Eliminación de captura manual y respuesta comercial más rápida."
      ],
      tools: ["n8n", "Kommo CRM", "Webhooks", "APIs REST"],
      media: [
        {
          type: "image",
          title: "Integración Webhooks → n8n → Kommo CRM",
          caption: "Sincronización automática de prospectos desde formularios web hacia el embudo de ventas.",
          sceneTheme: "workflow-nodes",
          badge: "n8n + Kommo",
          imageUrl: ""
        }
      ]
    },
    {
      id: "auto-bot-llamadas-eeuu",
      group: "automatizaciones",
      categoryLabel: "Bot de Voz · Proyecto Confidencial",
      title: "Bot para Llamadas con IA (Cliente en EE. UU.)",
      client: "Cliente en Estados Unidos (Confidencial)",
      period: "Automatización de Voz",
      shortDescription:
        "Bot automatizado de llamadas telefónicas para cliente en Estados Unidos. Por privacidad del cliente no se muestra el procedimiento, únicamente las tecnologías utilizadas.",
      fullDescription:
        "Implementación de un bot automatizado para gestión de llamadas telefónicas para un cliente en Estados Unidos. Por acuerdos de confidencialidad y privacidad del cliente, los detalles operativos, flujos internos y procedimiento no pueden mostrarse públicamente; este proyecto resume exclusivamente el stack tecnológico empleado.",
      highlights: [
        "Proyecto en producción para cliente en Estados Unidos.",
        "Integración de telefonía en la nube mediante Twilio.",
        "Orquestación conversacional de voz en tiempo real con Vapi.",
        "Automatización y conexión de flujos de respaldo con n8n.",
        "Procedimiento y arquitectura interna reservados por privacidad del cliente."
      ],
      tools: ["Twilio", "Vapi", "n8n"],
      media: [
        {
          type: "image",
          title: "Stack Tecnológico: Twilio · Vapi · n8n",
          caption: "Por privacidad del cliente en EE. UU., solo se muestran las tecnologías utilizadas.",
          sceneTheme: "workflow-nodes",
          badge: "Confidencial",
          imageUrl: ""
        }
      ]
    }
  ],

  // ==========================================================================
  // PORTAFOLIO FOTOGRÁFICO Y ENLACES A RECORRIDOS 360° ALOJADOS EXTERNOS
  // ==========================================================================
  tours360Links: [
    {
      id: "recorrido-360-1",
      title: "Recorrido Virtual 360° — Muestra Interactiva",
      subtitle: "Haz clic en la miniatura para abrir el recorrido 360° en su página alojada",
      description:
        "Captura y armado de recorrido virtual en 360° para explorar las instalaciones del lugar desde cualquier celular o computadora.",
      externalUrl: "https://ejemplo-tu-recorrido-360.com", // <-- Pon aquí el link real donde está alojado tu recorrido 360°
      thumbImageUrl: "" // <-- Puedes poner aquí la ruta de tu imagen miniatura (ej. "img/miniatura-360.jpg")
    }
  ],

  photoGallery: [
    {
      id: "foto-eventos-sociales",
      title: "Fotografía de Eventos Sociales",
      category: "Eventos Sociales · Freelance (Desde 2020)",
      description: "Cobertura de momentos especiales en eventos sociales, cuidando la iluminación natural y ambiental.",
      imageUrl: "multimedia/Eventos_sociales/IMG_0044.webp",
      photos: [
        "multimedia/Eventos_sociales/IMG_0044.webp",
        "multimedia/Eventos_sociales/IMG_0055.webp",
        "multimedia/Eventos_sociales/IMG_0059.webp",
        "multimedia/Eventos_sociales/IMG_0080.webp",
        "multimedia/Eventos_sociales/IMG_0125.webp",
        "multimedia/Eventos_sociales/_MG_0236.webp",
        "multimedia/Eventos_sociales/_MG_0511.webp",
        "multimedia/Eventos_sociales/_MG_3010.webp"
      ]
    },
    {
      id: "foto-sesiones-retrato",
      title: "Sesiones de Retrato",
      category: "Retrato en Locación y Exterior",
      description: "Sesiones individuales y de pareja con dirección de pose y revelado de color en Lightroom y Affinity.",
      imageUrl: "multimedia/Retratos/IMG_3341.webp",
      photos: [
        "multimedia/Retratos/IMG_0324 (1).webp",
        "multimedia/Retratos/IMG_3341.webp",
        "multimedia/Retratos/IMG_3843.webp",
        "multimedia/Retratos/IMG_3896.webp",
        "multimedia/Retratos/IMG_3910.webp",
        "multimedia/Retratos/IMG_3923.webp",
        "multimedia/Retratos/_MG_0015-4.webp",
        "multimedia/Retratos/_MG_0048.webp",
        "multimedia/Retratos/_MG_4645.webp",
        "multimedia/Retratos/_MG_4693.webp",
        "multimedia/Retratos/_MG_7339.webp",
        "multimedia/Retratos/_MG_7407.webp",
        "multimedia/Retratos/_MG_9298.webp"
      ]
    },
    {
      id: "foto-comercial-gastronomica",
      title: "Fotografía Comercial y de Producto",
      category: "Contenido para Negocios y Restaurantes",
      description: "Fotografía pensada para menús digitales, perfiles de Google Business y redes sociales.",
      imageUrl: "multimedia/Producto/IMG_6909.webp",
      photos: [
        "multimedia/Producto/IMG_6909.webp",
        "multimedia/Producto/IMG_7162.webp",
        "multimedia/Producto/IMG_7168.webp",
        "multimedia/Producto/_MG_0111-HDR.webp"
      ]
    }
  ],

  videoGallery: [
    {
      id: "video-cortometraje",
      title: "Cortometraje",
      category: "Producción Audiovisual",
      description: "Proyecto narrativo con dirección de fotografía, montaje y diseño sonoro.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1uFRq60BQA8BawhFmglsTHwxrjVf28CM0/preview"
    },
    {
      id: "video-guionismo-2",
      title: "Guionismo 2",
      category: "Guion y Realización",
      description: "Desarrollo audiovisual enfocado en narrativa visual, ritmo y encuadre.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/14sn6i76NLpqxIxxwpE1uGTwR2xMdjeoe/preview"
    },
    {
      id: "video-recorrido-chile",
      title: "Recorrido Chile",
      category: "Video Promocional · Vertical",
      description: "Muestra audiovisual en formato vertical de recorrido y ambientación de espacios.",
      orientation: "vertical",
      videoUrl: "https://drive.google.com/file/d/1yvI6lOTtOBDx5GxDUIt7P4hOAzBcF0qw/preview"
    },
    {
      id: "video-roses-n-wine-2",
      title: "Roses n Wine 2",
      category: "Edición Comercial",
      description: "Pieza audiovisual comercial con corrección de color y edición dinámica.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/18UH1j4nRjVezE5oOkvWIGrVKsA9IMB5C/preview"
    },
    {
      id: "video-rotoscopia",
      title: "Rotoscopia",
      category: "Animación y VFX",
      description: "Trabajo de rotoscopia cuadro por cuadro e integración visual.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1usS2XVBIJsv8Pa4NkvE3OiKHwQQyJPPH/preview"
    },
    {
      id: "video-stop-motion",
      title: "Stop Motion",
      category: "Animación cuadro por cuadro",
      description: "Animación realizada en técnica Stop Motion con iluminación controlada.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1g6flL2dhsI9l4e3NojvRhRUceI8nnkys/preview"
    },
    {
      id: "video-falso-documental",
      title: "Falso Documental",
      category: "Producción Audiovisual",
      description: "Pieza audiovisual en formato falso documental con narrativa, dirección y montaje.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1UIevbSphCJc_kmry3vjq1hSEqTecZWFZ/preview"
    },
    {
      id: "video-musical",
      title: "Video Musical",
      category: "Producción Musical · Edición",
      description: "Videoclip musical con edición rítmica, iluminación y corrección de color.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1KdEMH0GZWeFYnupCO0XK827ZSttjFgKp/preview"
    },
    {
      id: "video-persecucion",
      title: "Video Persecución",
      category: "Acción y Montaje",
      description: "Secuencia de persecución enfocada en continuidad, dinamismo de cámara y ritmo.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1dMzK0n00a3N9t9cUpZdFGT6ke5t-oWgr/preview"
    },
    {
      id: "video-cortometraje-antes-despues",
      title: "Cortometraje: Antes vs Después",
      category: "Corrección de Color y Postproducción",
      description: "Comparativa de etalonaje, corrección de color y acabado visual antes y después.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/15l8BG1Nca5HOkBAxsI-lRssAGNlpk_iL/preview"
    },
    {
      id: "video-del-tamal-mas-rico",
      title: "Del Tamal Más Rico",
      category: "Video Comercial · Gastronomía",
      description: "Pieza audiovisual promocional enfocada en producto gastronómico.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/19SRXnWYSwzaIOHlvLZDve-XIbGRFvE_h/preview"
    },
    {
      id: "video-edicion-audio-video",
      title: "Edición de Audio y Video",
      category: "Postproducción Audiovisual",
      description: "Muestra de montaje, diseño sonoro y sincronización audiovisual.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1_TmwVThNiSVi6nzRmZ-Irldg1M3Aaktt/preview"
    },
    {
      id: "video-feum",
      title: "FEUM",
      category: "Producción Audiovisual · Vertical",
      description: "Cobertura y edición en formato vertical de video institucional y de evento.",
      orientation: "vertical",
      videoUrl: "https://drive.google.com/file/d/1ArfeDjdkaSccR4xw4M3sAtKRroR0gRt8/preview"
    },
    {
      id: "video-like-vag-interclub",
      title: "Like Vag Interclub",
      category: "Evento Automotriz · Edición",
      description: "Video dinámico de evento automotriz con ritmo, tomas en movimiento y color.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/112DwzfGPrK19ZtdqGPuCs62-1cG1sipM/preview"
    },
    {
      id: "video-oneblack-musical",
      title: "Oneblack — Video Musical",
      category: "Videoclip Musical",
      description: "Producción y edición de videoclip musical con estilo visual nocturno.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1i8Hypma2nvsMpNs9ChlJ5FHrHI2CtLbl/preview"
    },
    {
      id: "video-predicar-con-el-ejemplo",
      title: "Predicar con el Ejemplo",
      category: "Producción Audiovisual",
      description: "Proyecto narrativo con enfoque en mensaje visual y edición.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/11ccJyczArJ8rJRkFPvpM2aRPcoe-UBLI/preview"
    },
    {
      id: "video-thumbs-up-coreografia",
      title: "Thumbs Up — Coreografía",
      category: "Video de Danza · Edición",
      description: "Grabación y edición rítmica de coreografía siguiendo el tempo musical.",
      orientation: "horizontal",
      videoUrl: "https://drive.google.com/file/d/1CshTOiPMIKXH_5tp_J2qERri_TaXEMpI/preview"
    }
  ],

  projects3D: [
    {
      id: "3d-p1",
      title: "Proyecto 3D — Animación P1",
      category: "Diseño y Animación 3D",
      description: "Animación tridimensional con modelado, iluminación y movimiento de cámara.",
      orientation: "horizontal",
      imageUrl: "",
      videoUrl: "https://drive.google.com/file/d/14jYm07lbekv-7roQt0MXSzq6RZsZ2j0z/preview",
      iframeUrl: ""
    },
    {
      id: "3d-render-1",
      title: "Render 3D — Escena 1",
      category: "Modelado y Render 3D",
      description: "Visualización tridimensional enfocada en materiales, texturas e iluminación.",
      orientation: "horizontal",
      imageUrl: "",
      videoUrl: "https://drive.google.com/file/d/1S5jcy1ORm3XlYj2iRL6AE0wq5KaG3hOQ/preview",
      iframeUrl: ""
    },
    {
      id: "3d-render-2",
      title: "Render 3D — Escena 2",
      category: "Modelado y Render 3D",
      description: "Render animado en 3D mostrando composición, luces y detalle de escena.",
      orientation: "horizontal",
      imageUrl: "",
      videoUrl: "https://drive.google.com/file/d/1WtHy1XFESOOpTpFj3eN871BQ-5kVrAYi/preview",
      iframeUrl: ""
    },
    {
      id: "3d-render-personaje",
      title: "Render de Personaje 3D",
      category: "Modelado de Personajes 3D",
      description: "Modelado, texturizado, iluminación y render animado de personaje en 3D.",
      orientation: "horizontal",
      imageUrl: "",
      videoUrl: "https://drive.google.com/file/d/1CSdAHRpxE08qZ-lOoGhhWz2aUYEVMLQK/preview",
      iframeUrl: ""
    }
  ],

  certificates: [
    {
      id: "cert-kommo-whatsapp",
      title: "Experto en Automatización WhatsApp Cloud API",
      issuer: "Kommo · BackYou Solutions",
      date: "2025",
      category: "Automatización & CRM",
      description: "Certificado en uso de WhatsApp Cloud API integrado con Kommo CRM para soluciones de interacción con el cliente.",
      skills: ["Kommo CRM", "WhatsApp Cloud API", "Automatización"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1DeB-GK89xHlJyxO6DdSuwXfv7ktULpN0&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1DeB-GK89xHlJyxO6DdSuwXfv7ktULpN0/preview",
      imageUrl: ""
    },
    {
      id: "cert-prompting-ia",
      title: "Prompting responsable: maximiza la IA en tu negocio",
      issuer: "Santander Open Academy · Microsoft | Founderz",
      date: "2025",
      category: "Inteligencia Artificial",
      description: "Certificado de finalización en uso responsable de prompts e inteligencia artificial aplicada a negocios.",
      skills: ["Inteligencia Artificial", "Prompting", "Productividad"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1TjI80Vsr1pPP6Yvq-fBRa8Hg6dirVuRG&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1TjI80Vsr1pPP6Yvq-fBRa8Hg6dirVuRG/preview",
      imageUrl: ""
    },
    {
      id: "cert-storytelling-marketing",
      title: "Storytelling en el Marketing Digital",
      issuer: "Santander Open Academy · The University of Chicago",
      date: "2024",
      category: "Marketing Digital",
      description: "Certificado de finalización en narrativa y storytelling aplicado a estrategias de marketing digital.",
      skills: ["Storytelling", "Marketing Digital", "Comunicación"],
      thumbUrl: "https://drive.google.com/thumbnail?id=178t1AAy_D426-6NGyyt2m15VvWnTHPwb&sz=w800",
      driveUrl: "https://drive.google.com/file/d/178t1AAy_D426-6NGyyt2m15VvWnTHPwb/preview",
      imageUrl: ""
    },
    {
      id: "cert-tripleten-maraton-datos",
      title: "Maratón de Datos: Automatización de búsqueda de empleo con Python",
      issuer: "TripleTen",
      date: "2023",
      category: "Datos & Python",
      description: "Certificado de participación en maratón de datos utilizando Python (Pandas, Seaborn), PostgreSQL, Google Colab y APIs.",
      skills: ["Python", "PostgreSQL", "Google Colab", "APIs"],
      thumbUrl: "https://drive.google.com/thumbnail?id=194HO-QwHL-Hur4yAb5oNTucmXtsGauX9&sz=w800",
      driveUrl: "https://drive.google.com/file/d/194HO-QwHL-Hur4yAb5oNTucmXtsGauX9/preview",
      imageUrl: ""
    },
    {
      id: "cert-photoshop",
      title: "Certificado Adobe Photoshop",
      issuer: "Formación en Diseño Digital",
      date: "2024",
      category: "Diseño Gráfico",
      description: "Acreditación en edición fotográfica, retoque digital y composición en Adobe Photoshop.",
      skills: ["Adobe Photoshop", "Retoque", "Diseño Gráfico"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1_6bqn47cYTj2kBOhvHIay6-UMVy5Jfa3&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1_6bqn47cYTj2kBOhvHIay6-UMVy5Jfa3/preview",
      imageUrl: ""
    },
    {
      id: "cert-leadsales-academy",
      title: "Diploma Leadsales Academy — Quiz 1",
      issuer: "Leadsales Academy",
      date: "2024",
      category: "CRM & Ventas",
      description: "Diploma de acreditación en gestión de conversaciones comerciales y embudos de ventas en CRM.",
      skills: ["Leadsales", "CRM", "Atención al Cliente"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1dKecZUZdMYW2aFnN82LN7Y4MuikM5sDc&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1dKecZUZdMYW2aFnN82LN7Y4MuikM5sDc/preview",
      imageUrl: ""
    },
    {
      id: "cert-ingles-b2-mm",
      title: "Certificación de Nivel de Inglés B2 (CEFR)",
      issuer: "MM Placement Test · British English",
      date: "2022",
      category: "Idiomas",
      description: "Reporte de desempeño acreditando nivel B2 según el Marco Común Europeo de Referencia (CEFR).",
      skills: ["Inglés B2", "CEFR", "Comunicación"],
      thumbUrl: "https://drive.google.com/thumbnail?id=13nTWqsD_tkRtHLPoqeaUcux3ZwVYY_eL&sz=w800",
      driveUrl: "https://drive.google.com/file/d/13nTWqsD_tkRtHLPoqeaUcux3ZwVYY_eL/preview",
      imageUrl: ""
    },
    {
      id: "cert-american-english-club",
      title: "Diploma de Formación Técnica — Carrera de Inglés (Plan 3 años)",
      issuer: "American English Club · SEP Morelos",
      date: "2018",
      category: "Idiomas",
      description: "Diploma por concluir los estudios de formación técnica correspondientes a la carrera de inglés.",
      skills: ["Inglés", "Formación Técnica"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1mcDWz2Iq2APVpVbpXKj7SDpAtctqlcsg&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1mcDWz2Iq2APVpVbpXKj7SDpAtctqlcsg/preview",
      imageUrl: ""
    },
    {
      id: "cert-sanamente-libremente",
      title: "SanaMente LibreMente: jóvenes por la paz y contra las adicciones",
      issuer: "Gobierno de México · SEP · UNAM · Tec de Monterrey",
      date: "2026",
      category: "Formación Integral",
      description: "Constancia de conclusión del curso de 16 horas en la plataforma SaberesMX.",
      skills: ["SaberesMX", "Formación Integral"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1Fn-8bgcnvuL-nQNShIOZJn6JODogqbeb&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1Fn-8bgcnvuL-nQNShIOZJn6JODogqbeb/preview",
      imageUrl: ""
    },
    {
      id: "cert-trabajo-remoto",
      title: "¿Trabajo remoto?",
      issuer: "Capacitación Digital",
      date: "2024",
      category: "Productividad",
      description: "Constancia en buenas prácticas, organización y herramientas para trabajo remoto efectivo.",
      skills: ["Trabajo Remoto", "Organización"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1a_-Os-r_J3XKih-OdyBQFB4LVfgsJczh&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1a_-Os-r_J3XKih-OdyBQFB4LVfgsJczh/preview",
      imageUrl: ""
    },
    {
      id: "cert-videollamadas",
      title: "Comunicación por videollamadas",
      issuer: "Capacitación Digital",
      date: "2024",
      category: "Comunicación Digital",
      description: "Constancia en comunicación efectiva y gestión de reuniones por videollamada.",
      skills: ["Comunicación", "Herramientas Digitales"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1FQLyLc08q3s8myt8SYOdiVAeTzOEtbfk&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1FQLyLc08q3s8myt8SYOdiVAeTzOEtbfk/preview",
      imageUrl: ""
    },
    {
      id: "cert-computo-basico",
      title: "Cómputo básico",
      issuer: "Capacitación Digital",
      date: "2024",
      category: "Tecnología",
      description: "Constancia en fundamentos de computación y manejo de herramientas informáticas.",
      skills: ["Cómputo", "Ofimática"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1mRdwbU5TktSyHPYhJ5M97iVioW80S0d2&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1mRdwbU5TktSyHPYhJ5M97iVioW80S0d2/preview",
      imageUrl: ""
    },
    {
      id: "cert-uso-interfaz",
      title: "Uso de interfaz de dispositivos",
      issuer: "Capacitación Digital",
      date: "2024",
      category: "Tecnología",
      description: "Constancia en uso y navegación eficiente de interfaces de dispositivos digitales.",
      skills: ["Interfaces", "Tecnología"],
      thumbUrl: "https://drive.google.com/thumbnail?id=12-7LnoPRDHofh13TIrquuVUYQssi76cU&sz=w800",
      driveUrl: "https://drive.google.com/file/d/12-7LnoPRDHofh13TIrquuVUYQssi76cU/preview",
      imageUrl: ""
    },
    {
      id: "cert-decisiones-inteligentes",
      title: "Decisiones inteligentes",
      issuer: "Capacitación Profesional",
      date: "2024",
      category: "Habilidades Profesionales",
      description: "Constancia en análisis y toma de decisiones estratégicas.",
      skills: ["Toma de Decisiones", "Análisis"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1mEWDeKNWPdP2ftk4J5fNWRqpVOdMjAJE&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1mEWDeKNWPdP2ftk4J5fNWRqpVOdMjAJE/preview",
      imageUrl: ""
    },
    {
      id: "cert-concentracion-agentes",
      title: "Concentración de agentes",
      issuer: "Capacitación Profesional",
      date: "2024",
      category: "Operación & Atención",
      description: "Constancia en enfoque operativo y atención para equipos y agentes.",
      skills: ["Productividad", "Atención"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1ge5ZtfWrWgGer7FUvhFQmusGKLQ_GdZ3&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1ge5ZtfWrWgGer7FUvhFQmusGKLQ_GdZ3/preview",
      imageUrl: ""
    },
    {
      id: "cert-finanzas-personales",
      title: "Finanzas Personales",
      issuer: "Hamburger University · Arcos Dorados",
      date: "2021",
      category: "Finanzas",
      description: "Certificado de conclusión del curso de Finanzas Personales.",
      skills: ["Finanzas Personales", "Administración"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1gy67C0UgqDoafuXs-NDQx_utvvNnPpKu&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1gy67C0UgqDoafuXs-NDQx_utvvNnPpKu/preview",
      imageUrl: ""
    },
    {
      id: "cert-cobaem-contabilidad",
      title: "Constancia de Formación para el Trabajo en Contabilidad",
      issuer: "COBAEM Plantel 01 Cuernavaca",
      date: "2020",
      category: "Formación Académica",
      description: "Constancia por acreditar el componente de formación para el trabajo en Contabilidad.",
      skills: ["Contabilidad", "COBAEM 01"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1icHwOnf-F5AEqwUf3ux9u6R_VFUC12xz&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1icHwOnf-F5AEqwUf3ux9u6R_VFUC12xz/preview",
      imageUrl: ""
    },
    {
      id: "cert-cobaem-diploma-distinguido",
      title: "Diploma — Miembro Distinguido Generación 2017–2020",
      issuer: "COBAEM Plantel 01 Cuernavaca",
      date: "2020",
      category: "Reconocimiento Académico",
      description: "Diploma otorgado como miembro distinguido de la Generación 2017–2020 en el Plantel 01 Cuernavaca.",
      skills: ["Desempeño Académico", "COBAEM 01"],
      thumbUrl: "https://drive.google.com/thumbnail?id=10OXvjlFP20usYoqNlbFjKnWG8bkCW5vg&sz=w800",
      driveUrl: "https://drive.google.com/file/d/10OXvjlFP20usYoqNlbFjKnWG8bkCW5vg/preview",
      imageUrl: ""
    },
    {
      id: "cert-cobaem-buena-conducta",
      title: "Constancia de Buena Conducta — Generación 2017–2020",
      issuer: "COBAEM Plantel 01 Cuernavaca",
      date: "2020",
      category: "Formación Académica",
      description: "Constancia oficial de buena conducta expedida por el Plantel 01 Cuernavaca.",
      skills: ["COBAEM 01"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1fQn6C0PtyBE-hBPLs4D-r-96jwHhyiCm&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1fQn6C0PtyBE-hBPLs4D-r-96jwHhyiCm/preview",
      imageUrl: ""
    },
    {
      id: "cert-secundaria",
      title: "Certificado de Educación Secundaria",
      issuer: "SEP · Sistema Educativo Nacional (Morelos)",
      date: "2017",
      category: "Formación Académica",
      description: "Certificado oficial de estudios de Educación Secundaria en la Escuela Secundaria Técnica Núm. 39.",
      skills: ["SEP", "Educación Básica"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1xxIZoBF6Eliq-GFiCAH3MRUv7PReA6qC&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1xxIZoBF6Eliq-GFiCAH3MRUv7PReA6qC/preview",
      imageUrl: ""
    },
    {
      id: "cert-cultura-ambiental",
      title: "Cultura ambiental",
      issuer: "Capacitación Ambiental",
      date: "2024",
      category: "Sustentabilidad",
      description: "Constancia en concientización y prácticas de cultura ambiental.",
      skills: ["Cultura Ambiental", "Sustentabilidad"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1B_y71EZZuG_J1qMcmAdubWruyir42WDY&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1B_y71EZZuG_J1qMcmAdubWruyir42WDY/preview",
      imageUrl: ""
    },
    {
      id: "cert-ahorro-energia",
      title: "Ahorro de energía (casa y oficina)",
      issuer: "Capacitación Ambiental",
      date: "2024",
      category: "Sustentabilidad",
      description: "Constancia en eficiencia y ahorro energético en el hogar y oficina.",
      skills: ["Eficiencia Energética", "Sustentabilidad"],
      thumbUrl: "https://drive.google.com/thumbnail?id=17SPoxHP7ABBE7ibkMoKtinz4Zy7NZLe2&sz=w800",
      driveUrl: "https://drive.google.com/file/d/17SPoxHP7ABBE7ibkMoKtinz4Zy7NZLe2/preview",
      imageUrl: ""
    },
    {
      id: "cert-gobernanza-aire",
      title: "Gobernanza del aire",
      issuer: "Capacitación Ambiental",
      date: "2024",
      category: "Sustentabilidad",
      description: "Constancia sobre gestión y gobernanza de la calidad del aire.",
      skills: ["Medio Ambiente", "Sustentabilidad"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1nxFLol7NdYE86qn2_uEe9iPByrNtGkDb&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1nxFLol7NdYE86qn2_uEe9iPByrNtGkDb/preview",
      imageUrl: ""
    },
    {
      id: "cert-movilidad-motorizada",
      title: "Movilidad motorizada",
      issuer: "Capacitación en Movilidad",
      date: "2024",
      category: "Movilidad y Seguridad",
      description: "Certificado en movilidad motorizada responsable y seguridad vial.",
      skills: ["Movilidad", "Seguridad Vial"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1lCE4tTlXzprtkTkZGOaT01Yfro8MdkvK&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1lCE4tTlXzprtkTkZGOaT01Yfro8MdkvK/preview",
      imageUrl: ""
    },
    {
      id: "cert-wrong-side-road",
      title: "Wrong Side of the Road — Certificate of Completion",
      issuer: "Diageo / UNITAR",
      date: "2024",
      category: "Movilidad y Seguridad",
      description: "Certificado de finalización en concientización sobre seguridad vial.",
      skills: ["Seguridad Vial", "Responsabilidad"],
      thumbUrl: "https://drive.google.com/thumbnail?id=1tUGHjBVRUBQUT8ZnUJbwEmqQUtruCDxj&sz=w800",
      driveUrl: "https://drive.google.com/file/d/1tUGHjBVRUBQUT8ZnUJbwEmqQUtruCDxj/preview",
      imageUrl: ""
    }
  ],
};
