# RAC Solutions — Sitio oficial (portafolio y soluciones)

**URL en producción:** <https://rac-solutions.vercel.app>
**Repositorio del sitio:** <https://github.com/Reidel-GodOfWar/rac-solutions>
**Registro de interesados (privado):** <https://github.com/Reidel-GodOfWar/rac-registros>

Landing ultramoderna de la MIPYME **RAC Solutions** (Reidel Alcántara Castellanos),
con estética de plataforma financiera: gráfico de velas en vivo, ticker, panel de
producción, pipeline de desarrollo, centro de descargas y registro de lanzamientos.

- **Front:** HTML + CSS + JS puro (sin frameworks). Service worker PWA incluido.
- **API:** función serverless `api/registro.js` (Vercel Functions, Node.js).
- **Hosting:** Vercel (despliegue desde este repositorio).

## Estructura

```
public/               → sitio estático (se publica tal cual)
  index.html            página única (secciones: hero, producción,
                        desarrollo, descargas, estudio, registro, contacto)
  404.html              error personalizado
  css/styles.css        estilos (temas oscuro/claro)
  js/data.js           ★ PANEL DE DATOS: edita aquí tus proyectos
  js/main.js            motor (gráfico, render, interacción)
  sw.js                 service worker (PWA offline básico)
  assets/               logo, iconos PWA, imagen OG
api/
  registro.js           endpoint POST /api/registro
vercel.json            cabeceras de seguridad y URLs limpias
```

## Actualizar contenido (sin tocar código)

Todo el contenido editable vive en `public/js/data.js`:

| Bloque         | Qué controla                                       |
| -------------- | -------------------------------------------------- |
| `marca`        | nombre, correo, GitHub                             |
| `estadisticas` | contadores del hero                                 |
| `ticker`       | cinta bursátil que recorre la pantalla              |
| `produccion`   | tarjetas de proyectos publicados (URL en vivo)      |
| `desarrollo`   | pipeline: etapa, avance, repos                     |
| `descargas`    | centro de descargas (web, Android, escritorio)      |

Después de editar, confirmar y subir: Vercel redespliega automáticamente.

## API de registro (`POST /api/registro`)

Cuerpo JSON: `{ nombre, email, interes, mensaje }`.

Almacenamiento por orden de preferencia (variables de entorno de Vercel):

1. **Neon PostgreSQL** — define `DATABASE_URL` con la cadena de conexión de Neon
   y crea la tabla (ver SQL abajo).
2. **GitHub** — define `GH_REGISTRO_TOKEN` (token con permiso `repo`) y
   `REPO_REGISTRO` (p. ej. `usuario/rac-registros`, repo **privado**). Cada
   registro se archiva como issue etiquetado `registro`.
3. Sin variables → responde `ok:false` con `codigo: "ALMACENAMIENTO_NO_CONFIGURADO"`
   y el sitio ofrece el respaldo por correo.

SQL para Neon:

```sql
CREATE TABLE IF NOT EXISTS registros (
  id          SERIAL PRIMARY KEY,
  nombre      TEXT NOT NULL,
  email       TEXT NOT NULL UNIQUE,
  interes     TEXT NOT NULL DEFAULT 'novedades',
  mensaje     TEXT,
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT now(),
  actualizado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

Consultar registros: `SELECT * FROM registros ORDER BY creado_en DESC;`
(o revisar los issues del repo privado `rac-registros`).

## Desarrollo local

```bash
node ../scripts/preview-server.js   # http://localhost:3000
```

## Despliegue

```bash
vercel --prod
```

O desde el panel de Vercel: New Project → importar este repo → Deploy.
Variables de entorno recomendadas: `DATABASE_URL`, `GH_REGISTRO_TOKEN`,
`REPO_REGISTRO`.
