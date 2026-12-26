/* ============================================================
   RAC Solutions — Panel de datos del sitio (EDITAR AQUÍ)
   ------------------------------------------------------------
   Este archivo es el único que necesitas tocar para actualizar
   el portafolio: proyectos en producción, pipeline de desarrollo,
   descargas, ticker y estadísticas.
   Guarda el archivo y vuelve a desplegar (ver README.md).
   ============================================================ */

window.RAC_DATA = {

  /* ---------- Identidad ---------- */
  marca: {
    nombre: "RAC Solutions",
    fundador: "Reidel Alcántara Castellanos",
    correo: "reidelalcantarac@gmail.com",
    github: "https://github.com/Reidel-GodOfWar"
  },

  /* ---------- Estadísticas del hero (contadores animados) ---------- */
  estadisticas: {
    produccion: 12,        // proyectos en producción
    desarrollo: 3,         // productos en desarrollo
    plataformas: 3,        // web · móvil · escritorio
    disponibilidad: 99.9   // % objetivo de disponibilidad
  },

  /* ---------- Cinta de cotizaciones (ticker) ---------- */
  /* signo: "sube" | "baja" | "plano" */
  ticker: [
    { simbolo: "RAC·SOL", valor: "en línea", signo: "sube", detalle: "portafolio activo" },
    { simbolo: "PRODUCCIÓN", valor: "12 apps", signo: "sube", detalle: "desplegadas" },
    { simbolo: "PALOMAGEST", valor: "web · api", signo: "sube", detalle: "gestión de palomares" },
    { simbolo: "CONSTRUCHUB", valor: "plataforma", signo: "sube", detalle: "gestión de obra" },
    { simbolo: "CALCMAT", valor: "cálculo", signo: "sube", detalle: "materiales" },
    { simbolo: "FICHA·COSTO", valor: "presupuestos", signo: "sube", detalle: "costos de obra" },
    { simbolo: "PRECONSNAV", valor: "navegador", signo: "sube", detalle: "recursos de obra" },
    { simbolo: "DEVVAULT", valor: "seguridad", signo: "plano", detalle: "bóveda digital" },
    { simbolo: "RACHA", valor: "mini-app", signo: "sube", detalle: "bot · api · app" },
    { simbolo: "DESARROLLO", valor: "+3", signo: "plano", detalle: "en pipeline" },
    { simbolo: "FLUTTER", valor: "Android·iOS", signo: "sube", detalle: "PalomaGest móvil" },
    { simbolo: "TAURI", valor: "Windows", signo: "sube", detalle: "suite de escritorio" },
    { simbolo: "UPTIME", valor: "99.9%", signo: "sube", detalle: "disponibilidad" },
    { simbolo: "MIPYME", valor: "Cuba", signo: "sube", detalle: "hecho con orgullo" }
  ],

  /* ============================================================
     PROYECTOS EN PRODUCCIÓN
     Editar/añadir/quitar tarjetas. `url` = enlace público de la
     aplicación en vivo. `repo` = enlace al código (opcional).
     ============================================================ */
  produccion: [
    {
      nombre: "PalomaGest Web",
      descripcion: "Sistema integral de gestión de palomares: control de ejemplares, seguimiento y estadísticas, con API propia y cliente Telegram.",
      url: "https://palomagest-qp6xufznz-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web", "API", "Telegram"]
    },
    {
      nombre: "ConstrucHub Plataforma",
      descripcion: "Plataforma para la gestión de proyectos de construcción: presupuesto, materiales y control de obra en una sola herramienta.",
      url: "https://construchub-plataforma-15du1jmg6.vercel.app",
      repo: "",
      tecnologias: ["Web", "Gestión", "Construcción"]
    },
    {
      nombre: "Control de Obra Cuba",
      descripcion: "Seguimiento diario de obras: partes de trabajo, avance físico y reportes para dirección técnica sobre el terreno.",
      url: "https://control-obra-cuba-he21yuysa.vercel.app",
      repo: "",
      tecnologias: ["Web", "Reportes"]
    },
    {
      nombre: "CalcMat Cuba",
      descripcion: "Calculadora de materiales para la construcción: cantidades, desperdicios y presupuesto por partida en segundos.",
      url: "https://calcmat-cuba-oz71p5h5q-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web", "Cálculo"]
    },
    {
      nombre: "Calculadora de Materiales",
      descripcion: "Versión clásica de la calculadora de materiales de construcción con catálogo de recursos y exportación de resultados.",
      url: "https://calculadora-materiales-cuba-nau0q3ou6.vercel.app",
      repo: "",
      tecnologias: ["Web"]
    },
    {
      nombre: "Ficha de Costo Cuba",
      descripcion: "Fichas de costo para presupuestos de obra: precios, rendimientos y composición de partidas actualizables.",
      url: "https://ficha-de-costo-cuba-8f32wq1x1.vercel.app",
      repo: "",
      tecnologias: ["Web", "Presupuesto"]
    },
    {
      nombre: "PreconsNav",
      descripcion: "Navegador de presupuestos y recursos de obra del ecosistema ConstrucHub: consulta rápida de partidas y precios.",
      url: "https://preconsnav-o4doz92o3-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web"]
    },
    {
      nombre: "DevVault",
      descripcion: "Bóveda digital del estudio: gestión segura de credenciales y activos de los proyectos.",
      url: "https://devvault-gguqv0qi6-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web", "Seguridad"]
    },
    {
      nombre: "Mac-Guard",
      descripcion: "Herramienta de protección y monitoreo para equipos de escritorio del estudio.",
      url: "https://mac-guard-cx1r1sfso-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web", "Seguridad"]
    },
    {
      nombre: "Adativa Business",
      descripcion: "Solución digital corporativa: presencia y gestión comercial para negocios.",
      url: "https://adativa-business-7ssqst33m.vercel.app",
      repo: "",
      tecnologias: ["Web", "Negocios"]
    },
    {
      nombre: "Racha Mini-App",
      descripcion: "Mini-app con bot y API dedicada: interacción social y gamificación con experiencia instantánea.",
      url: "https://racha-miniapp-ia69yvgsb-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Mini-app", "Bot", "API"]
    },
    {
      nombre: "Tripilingos IJ",
      descripcion: "Proyecto experimental del estudio: idiomas y comunicación en una experiencia ligera.",
      url: "https://tripilingos-lshe730r4-reidel-alcantara-castellanos-projects.vercel.app",
      repo: "",
      tecnologias: ["Web", "Experimental"]
    }
    /* Para añadir otro proyecto, copia un bloque como este:
    ,{
      nombre: "Nuevo proyecto",
      descripcion: "Descripción corta del producto.",
      url: "https://enlace-de-produccion.vercel.app",
      repo: "https://github.com/Reidel-GodOfWar/nuevo-proyecto",
      tecnologias: ["Web"]
    }
    */
  ],

  /* ============================================================
     PROYECTOS EN DESARROLLO (pipeline / roadmap)
     etapa: "diseño" | "desarrollo" | "pruebas" | "beta"
     ============================================================ */
  desarrollo: [
    {
      nombre: "PalomaGest Móvil",
      descripcion: "Reconstrucción nativa en Flutter (Android / iOS) con API renovada y matriz de paridad completa. Línea 0.1.0 en curso.",
      etapa: "desarrollo",
      avance: 45,
      repo: "https://github.com/Reidel-GodOfWar/palomagest-flutter",
      meta: "Android · iOS",
      actualizado: "dic. 2026"
    },
    {
      nombre: "ConstrucHub Suite PC",
      descripcion: "Suite de escritorio 100% offline para Windows: ConstrucHub + PreconsNav + Control de Obra en un envoltorio Tauri 2 con PostgreSQL embebido.",
      etapa: "beta",
      avance: 75,
      repo: "https://github.com/Reidel-GodOfWar/construchub-suite-pc",
      meta: "Windows",
      actualizado: "dic. 2026"
    },
    {
      nombre: "SketchUp MCP",
      descripcion: "Conecta SketchUp Pro 2024+ con clientes de IA mediante MCP: plugin Ruby (58 comandos) y servidor Python/FastMCP con 32 pruebas E2E.",
      etapa: "pruebas",
      avance: 85,
      repo: "https://github.com/Reidel-GodOfWar/sketchup-mcp",
      meta: "Plugin · IA",
      actualizado: "dic. 2026"
    }
  ],

  /* ============================================================
     CENTRO DE DESCARGAS
     tipo: "web" (abrir en línea) | "android" | "escritorio"
     url = destino principal · aviso = texto si aún no hay paquete
     ============================================================ */
  descargas: [
    {
      nombre: "PalomaGest Suite PC",
      tipo: "escritorio",
      version: "beta",
      tamano: "instalador Windows",
      url: "https://github.com/Reidel-GodOfWar/construchub-suite-pc",
      urlTexto: "Código fuente",
      aviso: "El instalador .exe/.msi se publicará aquí al salir de beta. Ya puedes compilarlo desde el repositorio."
    },
    {
      nombre: "PalomaGest Móvil",
      tipo: "android",
      version: "0.1.0",
      tamano: "APK · iOS próximamente",
      url: "https://github.com/Reidel-GodOfWar/palomagest-flutter",
      urlTexto: "Repositorio",
      aviso: "El APK de las primeras versiones se publicará en cuanto cierre la línea 0.1.0."
    },
    {
      nombre: "PalomaGest Web",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://palomagest-qp6xufznz-reidel-alcantara-castellanos-projects.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "ConstrucHub Plataforma",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://construchub-plataforma-15du1jmg6.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "CalcMat Cuba",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://calcmat-cuba-oz71p5h5q-reidel-alcantara-castellanos-projects.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "Ficha de Costo Cuba",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://ficha-de-costo-cuba-8f32wq1x1.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "Control de Obra Cuba",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://control-obra-cuba-he21yuysa.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "Racha Mini-App",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://racha-miniapp-ia69yvgsb-reidel-alcantara-castellanos-projects.vercel.app",
      urlTexto: "Abrir app"
    }
  ]
};
