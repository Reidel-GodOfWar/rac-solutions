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
    github: "https://github.com/Reidel-GodOfWar",
    github2: "https://github.com/ReidelAlcantara"
  },

  /* ---------- Estadísticas del hero (contadores animados) ---------- */
  estadisticas: {
    produccion: 19,        // proyectos/apps en producción
    desarrollo: 5,         // productos en desarrollo
    plataformas: 3,        // web · móvil · escritorio
    descargas: 60,         // releases publicados (APK/instaladores)
    disponibilidad: 99.9   // % objetivo de disponibilidad
  },

  /* ---------- Cinta de cotizaciones (ticker) ---------- */
  /* signo: "sube" | "baja" | "plano" */
  ticker: [
    { simbolo: "RAC·SOL", valor: "en línea", signo: "sube", detalle: "portafolio activo" },
    { simbolo: "PRODUCCIÓN", valor: "19 apps", signo: "sube", detalle: "desplegadas" },
    { simbolo: "PALOMAGEST", valor: "v5.0.0", signo: "sube", detalle: "gestiondepalomares.cu" },
    { simbolo: "CONSTRUCHUB", valor: "v1.0.8", signo: "sube", detalle: "suite de obra" },
    { simbolo: "PRECONSNAV", valor: "v0.11.0", signo: "sube", detalle: "PRECONS III" },
    { simbolo: "CALCMAT", valor: "v1.6.0", signo: "sube", detalle: "materiales" },
    { simbolo: "ADAWALLET", valor: "v1.2.0", signo: "sube", detalle: "gastos · Cuba" },
    { simbolo: "LA·ISLA", valor: "v2.1.1", signo: "sube", detalle: "mercado digital" },
    { simbolo: "DEVVAULT", valor: "bóveda", signo: "plano", detalle: "para programar con IA" },
    { simbolo: "DOSIFICA", valor: "NC 175", signo: "sube", detalle: "normas cubanas" },
    { simbolo: "RACHA", valor: "mini-app", signo: "sube", detalle: "bot · api · app" },
    { simbolo: "RELEASES", valor: "+60", signo: "sube", detalle: "APK · exe · msi" },
    { simbolo: "UPTIME", valor: "99.9%", signo: "sube", detalle: "disponibilidad" },
    { simbolo: "MIPYME", valor: "Cuba", signo: "sube", detalle: "hecho con orgullo" }
  ],

  /* ============================================================
     PROYECTOS EN PRODUCCIÓN
     Editar/añadir/quitar tarjetas. `url` = enlace público de la
     aplicación en vivo. `repo` = enlace al código (opcional).
     `fuente`: texto corto de la plataforma ("Dominio propio", "Vercel"...)
     ============================================================ */
  produccion: [
    {
      nombre: "PalomaGest",
      descripcion: "Gestión integral de palomares: web, APK, mini-app de Telegram y API. 37 versiones publicadas y dominio propio al servicio de los criadores.",
      url: "https://gestiondepalomares.cu",
      repo: "https://github.com/ReidelAlcantara/Gestion-De-Palomares-Web-Telegram-Escritorio",
      tecnologias: ["Dominio propio", "APK", "Telegram", "API"],
      fuente: "gestiondepalomares.cu"
    },
    {
      nombre: "ConstrucHub",
      descripcion: "Gestión integral de la construcción turística en Cuba: PWA Next.js 16 con base Neon, plataforma y escritorio sincronizados.",
      url: "https://construc-hub-nine.vercel.app",
      repo: "https://github.com/ReidelAlcantara/construchub-suite",
      tecnologias: ["Next.js", "PWA", "Neon"],
      fuente: "construc-hub-nine.vercel.app"
    },
    {
      nombre: "PreconsNav",
      descripcion: "Navegador moderno del PRECONS III para presupuestistas: web PWA, mini-app de Telegram e instalador Windows Tauri 2, offline-first.",
      url: "https://preconsnav.vercel.app",
      repo: "https://github.com/ReidelAlcantara/preconsnav",
      tecnologias: ["PWA", "Telegram", "Tauri 2"],
      fuente: "preconsnav.vercel.app"
    },
    {
      nombre: "CalcMat Cuba",
      descripcion: "Calculadora de materiales con normas cubanas: morteros, hormigones, muros y revestimientos, con APK Android e instalador Windows.",
      url: "https://calcmat-cuba.vercel.app",
      repo: "",
      tecnologias: ["Next.js", "APK", "Escritorio"],
      fuente: "calcmat-cuba.vercel.app"
    },
    {
      nombre: "Control de Obra Cuba",
      descripcion: "Control de obra y certificaciones PRECONS III para el inversionista: partes diarios y avance físico, offline-first.",
      url: "https://control-obra-cuba.vercel.app",
      repo: "https://github.com/ReidelAlcantara/control-obra-cuba",
      tecnologias: ["PWA", "PRECONS III"],
      fuente: "control-obra-cuba.vercel.app"
    },
    {
      nombre: "Calculadora de Materiales",
      descripcion: "PWA offline-first conforme a las tablas cubanas de consumo (UCLV/EcuRed): morteros, hormigones, enchapes, pisos y techos.",
      url: "https://calculadora-materiales-cuba.vercel.app",
      repo: "https://github.com/ReidelAlcantara/calculadora-materiales-cuba",
      tecnologias: ["PWA", "Offline"],
      fuente: "calculadora-materiales-cuba.vercel.app"
    },
    {
      nombre: "Ficha de Costo Cuba",
      descripcion: "Fichas de costos y gastos conforme a la Resolución 148/2023 del MFP: precios, rendimientos y composición de partidas.",
      url: "https://ficha-de-costo-cuba.vercel.app",
      repo: "https://github.com/ReidelAlcantara/Ficha-de-Costo-Cuba",
      tecnologias: ["Web", "Res. 148/2023"],
      fuente: "ficha-de-costo-cuba.vercel.app"
    },
    {
      nombre: "Ficha de Costo Telegram",
      descripcion: "Mini-app de Telegram de fichas de costo: presupuestos de obra dentro del mensajero, sin instalar nada.",
      url: "https://ficha-de-costo.vercel.app",
      repo: "https://github.com/ReidelAlcantara/Ficha-de-Costo-Telegram",
      tecnologias: ["Telegram", "Mini-app"],
      fuente: "ficha-de-costo.vercel.app"
    },
    {
      nombre: "Dosifica Cuba",
      descripcion: "PWA de dosificación y consumo de materiales según NC 175:2018, NC 120:2018 y PRECONS III (MICONS). MVVM + Prisma + Neon + Capacitor.",
      url: "https://github.com/ReidelAlcantara/dosifica-cuba",
      repo: "https://github.com/ReidelAlcantara/dosifica-cuba",
      tecnologias: ["PWA", "NC cubanas", "Prisma"],
      fuente: "repositorio público"
    },
    {
      nombre: "DevVault",
      descripcion: "Bóveda personal para programar con IA: prompts, archivos de agente, tokens cifrados y snippets organizados por proyecto.",
      url: "https://devvault-rosy.vercel.app",
      repo: "https://github.com/ReidelAlcantara/devvault",
      tecnologias: ["Next.js", "Neon", "IA"],
      fuente: "devvault-rosy.vercel.app"
    },
    {
      nombre: "Mac-Guard",
      descripcion: "Control y gestión de MACs de la red doméstica (TP-Link): registro de dispositivos y detección de intrusos en el Wi-Fi.",
      url: "https://mac-guard.vercel.app",
      repo: "https://github.com/ReidelAlcantara/mac-guard",
      tecnologias: ["Web", "Redes"],
      fuente: "mac-guard.vercel.app"
    },
    {
      nombre: "LaIslaMarket",
      descripcion: "Mercado digital de la Isla de la Juventud: compraventa multitienda con pagos del ecosistema QvaPay y APK oficial.",
      url: "https://isla-market-eosin.vercel.app",
      repo: "https://github.com/ReidelAlcantara/la-isla-market-qvapay",
      tecnologias: ["QvaPay", "APK", "Mini-app"],
      fuente: "isla-market-eosin.vercel.app"
    },
    {
      nombre: "AdaWallet",
      descripcion: "Gestión de gastos e ingresos adaptada a Cuba: APK Android con versionado público y canal oficial de distribución.",
      url: "https://github.com/ReidelAlcantara/AdaWallet-Releases",
      repo: "https://github.com/ReidelAlcantara/AdaWallet-Releases",
      tecnologias: ["Android", "APK"],
      fuente: "canal de releases"
    },
    {
      nombre: "AdaTiva Business",
      descripcion: "Plataforma de gestión y automatización de negocios: bot de Telegram, mini-app y landing SaaS desplegados en Cloudflare Workers.",
      url: "https://github.com/ReidelAlcantara/adativa-business",
      repo: "https://github.com/ReidelAlcantara/adativa-business",
      tecnologias: ["Telegram", "SaaS", "Workers"],
      fuente: "Cloudflare Workers"
    },
    {
      nombre: "QvaRadar",
      descripcion: "Inteligencia de mercados financieros y P2P como mini-app de QvaPay: datos trazables, análisis y oportunidades en tiempo real.",
      url: "https://github.com/ReidelAlcantara/qvaradar",
      repo: "https://github.com/ReidelAlcantara/qvaradar",
      tecnologias: ["QvaPay", "Mini-app", "Datos"],
      fuente: "mini-app QvaPay"
    },
    {
      nombre: "Racha",
      descripcion: "Bot + mini-app de Telegram para hábitos y foco con gamificación social: rachas, retos y progreso compartido.",
      url: "https://github.com/ReidelAlcantara/racha",
      repo: "https://github.com/ReidelAlcantara/racha",
      tecnologias: ["Telegram", "Bot", "Gamificación"],
      fuente: "mini-app Telegram"
    },
    {
      nombre: "ConstrucHub Desktop",
      descripcion: "App de escritorio Tauri 2 de ConstrucHub: persistencia 100% local, sincronización bidireccional y auto-actualización firmada.",
      url: "https://github.com/ReidelAlcantara/ConstrucHub-Desktop/releases",
      repo: "https://github.com/ReidelAlcantara/ConstrucHub-Desktop",
      tecnologias: ["Tauri 2", "Windows", "Auto-update"],
      fuente: "9 releases públicos"
    },
    {
      nombre: "Gestión de Palomares (Flutter)",
      descripcion: "Aplicación Flutter de colombicultura: cría, salud y finanzas del palomar, con APK v1.0.3 publicado.",
      url: "https://github.com/ReidelAlcantara/flutter_gestion_de_palomares_full",
      repo: "https://github.com/ReidelAlcantara/flutter_gestion_de_palomares_full",
      tecnologias: ["Flutter", "Android"],
      fuente: "APK v1.0.3"
    },
    {
      nombre: "SketchUp MCP",
      descripcion: "Conecta SketchUp Pro 2024+ con clientes de IA mediante MCP: plugin Ruby (58 comandos) y servidor Python/FastMCP con 32 pruebas E2E.",
      url: "https://github.com/Reidel-GodOfWar/sketchup-mcp",
      repo: "https://github.com/Reidel-GodOfWar/sketchup-mcp",
      tecnologias: ["MCP", "Ruby", "IA"],
      fuente: "plugin + servidor"
    }
    /* Para añadir otro proyecto, copia un bloque como este:
    ,{
      nombre: "Nuevo proyecto",
      descripcion: "Descripción corta del producto.",
      url: "https://enlace-de-produccion.vercel.app",
      repo: "https://github.com/ReidelAlcantara/nuevo-proyecto",
      tecnologias: ["Web"],
      fuente: "vercel.app"
    }
    */
  ],

  /* ============================================================
     PROYECTOS EN DESARROLLO (pipeline / roadmap)
     etapa: "diseño" | "desarrollo" | "pruebas" | "beta"
     ============================================================ */
  desarrollo: [
    {
      nombre: "PalomaGest Móvil (Flutter)",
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
    },
    {
      nombre: "Ficha de Costo Escritorio",
      descripcion: "Ficha de costo para escritorio y mini-app de Telegram: unificando la línea 148/2023 en una sola base de código.",
      etapa: "desarrollo",
      avance: 55,
      repo: "https://github.com/ReidelAlcantara/Ficha-de-Costo-Cuba-App",
      meta: "Windows · Telegram",
      actualizado: "abr. 2026"
    },
    {
      nombre: "QvaRadar",
      descripcion: "Inteligencia de mercados financieros y P2P en tiempo real como mini-app de QvaPay: datos trazables y análisis de oportunidades.",
      etapa: "desarrollo",
      avance: 35,
      repo: "https://github.com/ReidelAlcantara/qvaradar",
      meta: "Mini-app QvaPay",
      actualizado: "nov. 2026"
    }
  ],

  /* ============================================================
     CENTRO DE DESCARGAS
     tipo: "web" (abrir en línea) | "android" | "escritorio"
     url = destino principal · aviso = texto si aún no hay paquete
     ============================================================ */
  descargas: [
    {
      nombre: "PalomaGest APK",
      tipo: "android",
      version: "v5.0.0",
      tamano: "Android · 37 versiones",
      url: "https://github.com/ReidelAlcantara/PalomaGest-APK/releases/download/v5.0.0/PalomaGest-v5.0.0.apk",
      urlTexto: "Descargar APK"
    },
    {
      nombre: "CalcMat Cuba",
      tipo: "android",
      version: "v1.6.0",
      tamano: "Android",
      url: "https://github.com/ReidelAlcantara/calcmat-cuba-releases/releases/download/v1.6.0/CalcMat-Cuba-v1.6.0.apk",
      urlTexto: "Descargar APK"
    },
    {
      nombre: "AdaWallet",
      tipo: "android",
      version: "v1.2.0",
      tamano: "Android",
      url: "https://github.com/ReidelAlcantara/AdaWallet-Releases/releases/download/v1.2.0/AdaWallet-v1.2.0.apk",
      urlTexto: "Descargar APK"
    },
    {
      nombre: "LaIslaMarket",
      tipo: "android",
      version: "v2.1.1",
      tamano: "Android",
      url: "https://github.com/ReidelAlcantara/LaIslaMarket-Releases/releases/download/apk-2.1.1/LaIslaMarket-2.1.1.apk",
      urlTexto: "Descargar APK"
    },
    {
      nombre: "PalomaGest Suite PC (instalador)",
      tipo: "escritorio",
      version: "v1.0.8",
      tamano: "Windows",
      url: "https://github.com/ReidelAlcantara/ConstrucHub-Desktop/releases/download/v1.0.8/ConstrucHub_1.0.8_x64-setup.exe",
      urlTexto: "Descargar .exe"
    },
    {
      nombre: "PreconsNav Escritorio",
      tipo: "escritorio",
      version: "v0.11.0",
      tamano: "Windows",
      url: "https://github.com/ReidelAlcantara/preconsnav-releases/releases/download/v0.11.0/PreconsNav_0.11.0_x64-setup.exe",
      urlTexto: "Descargar .exe"
    },
    {
      nombre: "CalcMat Escritorio",
      tipo: "escritorio",
      version: "v1.6.0",
      tamano: "Windows",
      url: "https://github.com/ReidelAlcantara/calcmat-cuba-releases/releases/download/v1.6.0/CalcMat.Cuba_1.6.0_x64-setup.exe",
      urlTexto: "Descargar .exe"
    },
    {
      nombre: "PalomaGest Web",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://gestiondepalomares.cu",
      urlTexto: "Abrir app"
    },
    {
      nombre: "ConstrucHub",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://construc-hub-nine.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "PreconsNav Web",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://preconsnav.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "Control de Obra Cuba",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://control-obra-cuba.vercel.app",
      urlTexto: "Abrir app"
    },
    {
      nombre: "Ficha de Costo Cuba",
      tipo: "web",
      version: "estable",
      tamano: "sin instalación",
      url: "https://ficha-de-costo-cuba.vercel.app",
      urlTexto: "Abrir app"
    }
  ]
};
