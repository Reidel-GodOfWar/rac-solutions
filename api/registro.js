/* ============================================================
   RAC Solutions — API de registro (/api/registro)
   ------------------------------------------------------------
   Almacenamiento por orden de preferencia:
     1) Neon PostgreSQL      → variable DATABASE_URL
        (tabla "registros"; ver README para activarla)
     2) GitHub (repo privado) → variables GH_REGISTRO_TOKEN
        y REPO_REGISTRO (ej.: "usuario/rac-registros");
        cada registro se guarda como issue etiquetado "registro".
     3) Sin almacenamiento    → respuesta honesta con código
        ALMACENAMIENTO_NO_CONFIGURADO para que el sitio ofrezca
        el respaldo por correo.
   ============================================================ */

module.exports = async function (req, res) {
  /* CORS básico (mismo origen + pruebas externas) */
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== "POST") {
    return responder(res, 405, { ok: false, mensaje: "Método no permitido." });
  }

  /* ---------- Lectura y validación del cuerpo ---------- */
  let cuerpo = "";
  try {
    for await (const trozo of req) cuerpo += trozo;
  } catch (e) {
    return responder(res, 400, { ok: false, mensaje: "Solicitud mal formada." });
  }

  let datos = {};
  try { datos = JSON.parse(cuerpo || "{}"); } catch (e) { datos = {}; }

  const nombre = String(datos.nombre || "").trim().slice(0, 80);
  const email = String(datos.email || "").trim().toLowerCase().slice(0, 120);
  const interes = String(datos.interes || "novedades").trim().slice(0, 40);
  const mensaje = String(datos.mensaje || "").trim().slice(0, 500);

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (nombre.length < 2 || !emailValido) {
    return responder(res, 422, {
      ok: false,
      codigo: "DATOS_INVALIDOS",
      mensaje: "Nombre y correo válidos son obligatorios."
    });
  }

  /* Etiqueta de interés desconocida → valor por defecto "novedades" */
  const intereses = ["novedades", "web", "movil", "escritorio", "colaborar"];
  const interesLimpio = intereses.indexOf(interes) !== -1 ? interes : "novedades";

  /* ---------- 1) Neon PostgreSQL ---------- */
  if (process.env.DATABASE_URL) {
    try {
      const { neon } = require("@neondatabase/serverless");
      const sql = neon(process.env.DATABASE_URL);
      const filas = await sql`
        INSERT INTO registros (nombre, email, interes, mensaje)
        VALUES (${nombre}, ${email}, ${interesLimpio}, ${mensaje})
        ON CONFLICT (email) DO UPDATE
          SET nombre = EXCLUDED.nombre,
              interes = EXCLUDED.interes,
              mensaje = EXCLUDED.mensaje,
              actualizado_en = now()
        RETURNING id
      `;
      return responder(res, 200, {
        ok: true,
        almacen: "neon",
        mensaje: "Registro guardado en la base de datos del estudio. ¡Bienvenido!"
      });
    } catch (e) {
      /* Si Neon falla, se intenta el respaldo de GitHub */
      console.error("Neon error:", e && e.message);
    }
  }

  /* ---------- 2) GitHub (repo privado de registros) ---------- */
  if (process.env.GH_REGISTRO_TOKEN && process.env.REPO_REGISTRO) {
    try {
      const repo = process.env.REPO_REGISTRO;
      const r = await fetch(`https://api.github.com/repos/${repo}/issues`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GH_REGISTRO_TOKEN}`,
          "Accept": "application/vnd.github+json",
          "User-Agent": "rac-solutions-registro",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: `Registro: ${nombre} (${interesLimpio})`,
          body: [
            `**Nombre:** ${nombre}`,
            `**Correo:** ${email}`,
            `**Interés:** ${interesLimpio}`,
            mensaje ? `**Mensaje:** ${mensaje}` : null,
            `**Fecha:** ${new Date().toISOString()}`
          ].filter(Boolean).join("\n"),
          labels: ["registro", `interes-${interesLimpio}`]
        })
      });
      if (r.ok) {
        return responder(res, 200, {
          ok: true,
          almacen: "github",
          mensaje: "Registro recibido y archivado en el cuaderno del estudio. ¡Bienvenido!"
        });
      }
      console.error("GitHub registro error:", r.status);
    } catch (e) {
      console.error("GitHub fetch error:", e && e.message);
    }
  }

  /* ---------- 3) Sin almacenamiento configurado ---------- */
  return responder(res, 200, {
    ok: false,
    codigo: "ALMACENAMIENTO_NO_CONFIGURADO",
    mensaje: "El registro en línea se activará muy pronto; mientras tanto puedes escribirnos por correo."
  });
};

function responder(res, codigo, cuerpo) {
  res.statusCode = codigo;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(cuerpo));
}
