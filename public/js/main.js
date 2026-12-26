/* ============================================================
   RAC Solutions — Motor del sitio
   Gráfico de velas en vivo · ticker · renderizado · interacción
   ============================================================ */
(function () {
  "use strict";

  var D = window.RAC_DATA || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMov = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cursorFino = window.matchMedia("(pointer: fine)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ============ 1. Gráfico de velas (canvas) ============ */
  function iniciarGrafico() {
    var canvas = $("#grafico");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var UP = "#26a69a", DOWN = "#ef5350", GRID = "rgba(148,163,184,0.10)", TXT = "#8b93a7";
    var PASO = 13, INTERVALO = 950, MAX = 64;
    var serie = [], viva = null, precio = 118.4, progreso = 0, ultimoT = 0, raton = null;
    var dpr = 1, W = 0, H = 0;

    function nuevaVela(apertura) {
      var o = apertura;
      return { o: o, h: o, l: o, c: o };
    }
    for (var i = 0; i < MAX; i++) {
      var v = nuevaVela(precio);
      v.c = v.o * (1 + (Math.random() - 0.44) * 0.016);
      v.h = Math.max(v.o, v.c) * (1 + Math.random() * 0.007);
      v.l = Math.min(v.o, v.c) * (1 - Math.random() * 0.007);
      serie.push(v);
      precio = v.c;
    }
    viva = nuevaVela(precio);

    function medir() {
      var r = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      W = Math.max(300, r.width); H = Math.max(180, r.height);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rangoY() {
      var mn = Infinity, mx = -Infinity;
      var todas = serie.concat([viva]);
      for (var i = 0; i < todas.length; i++) {
        if (todas[i].l < mn) mn = todas[i].l;
        if (todas[i].h > mx) mx = todas[i].h;
      }
      var margen = (mx - mn) * 0.12 || 1;
      return { min: mn - margen, max: mx + margen };
    }

    function dibujar() {
      var r = rangoY();
      var arriba = 14, abajo = H - 12, ejeX = W - 58, xDerecha = ejeX - 4;
      ctx.clearRect(0, 0, W, H);

      /* rejilla horizontal + escala de precios */
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.textBaseline = "middle";
      for (var g = 0; g <= 4; g++) {
        var yy = arriba + (abajo - arriba) * g / 4;
        var pr = r.max - (r.max - r.min) * g / 4;
        ctx.strokeStyle = GRID; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(ejeX, yy); ctx.stroke();
        ctx.fillStyle = TXT; ctx.textAlign = "left";
        ctx.fillText(pr.toFixed(2), ejeX + 8, yy);
      }
      /* rejilla vertical */
      for (var xg = xDerecha; xg > -PASO; xg -= PASO * 6) {
        ctx.strokeStyle = GRID;
        ctx.beginPath(); ctx.moveTo(xg, arriba); ctx.lineTo(xg, abajo); ctx.stroke();
      }

      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, ejeX, H); ctx.clip();
      var len = serie.length;

      function xDe(i) { return xDerecha - (len - 1 - i + progreso) * PASO; }

      /* velas completadas */
      for (var i = 0; i < len; i++) {
        var c = serie[i];
        if (c == null) continue;
        var x = xDe(i);
        if (x < -PASO) continue;
        var col = c.c >= c.o ? UP : DOWN;
        var yO = arriba + (r.max - c.o) / (r.max - r.min) * (abajo - arriba);
        var yC = arriba + (r.max - c.c) / (r.max - r.min) * (abajo - arriba);
        var yH = arriba + (r.max - c.h) / (r.max - r.min) * (abajo - arriba);
        var yL = arriba + (r.max - c.l) / (r.max - r.min) * (abajo - arriba);
        ctx.strokeStyle = col; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, yH); ctx.lineTo(x, yL); ctx.stroke();
        ctx.fillStyle = col;
        var cuerpo = Math.max(1, Math.abs(yC - yO));
        ctx.fillRect(x - 4.5, Math.min(yO, yC), 9, cuerpo);
      }

      /* vela viva (entra desde la derecha) */
      var xViva = xDerecha + (1 - progreso) * PASO;
      var cV = viva;
      var colV = cV.c >= cV.o ? UP : DOWN;
      var yOv = arriba + (r.max - cV.o) / (r.max - r.min) * (abajo - arriba);
      var yCv = arriba + (r.max - cV.c) / (r.max - r.min) * (abajo - arriba);
      var yHv = arriba + (r.max - cV.h) / (r.max - r.min) * (abajo - arriba);
      var yLv = arriba + (r.max - cV.l) / (r.max - r.min) * (abajo - arriba);
      ctx.shadowColor = colV; ctx.shadowBlur = 10;
      ctx.strokeStyle = colV; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(xViva, yHv); ctx.lineTo(xViva, yLv); ctx.stroke();
      ctx.fillStyle = colV;
      ctx.fillRect(xViva - 4.5, Math.min(yOv, yCv), 9, Math.max(1, Math.abs(yCv - yOv)));
      ctx.shadowBlur = 0;

      /* línea de último precio */
      var yUlt = yCv;
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = colV; ctx.globalAlpha = 0.7; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, yUlt); ctx.lineTo(ejeX, yUlt); ctx.stroke();
      ctx.globalAlpha = 1; ctx.setLineDash([]);
      ctx.restore();

      /* etiqueta de último precio en el eje */
      var etiqueta = cV.c.toFixed(2);
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      var anchoT = ctx.measureText(etiqueta).width + 12;
      ctx.fillStyle = colV;
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(W - anchoT - 4, yUlt - 9, anchoT, 18, 4); ctx.fill(); }
      else ctx.fillRect(W - anchoT - 4, yUlt - 9, anchoT, 18);
      ctx.fillStyle = "#fff"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      ctx.fillText(etiqueta, W - anchoT + 2, yUlt);

      /* crosshair */
      if (raton && raton.x < ejeX) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(raton.x, arriba); ctx.lineTo(raton.x, abajo); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, raton.y); ctx.lineTo(ejeX, raton.y); ctx.stroke();
        ctx.setLineDash([]);
        var prC = r.max - (raton.y - arriba) / (abajo - arriba) * (r.max - r.min);
        var etiq2 = prC.toFixed(2);
        var a2 = ctx.measureText(etiq2).width + 12;
        ctx.fillStyle = "#2a3142";
        ctx.beginPath();
        if (ctx.roundRect) { ctx.roundRect(W - a2 - 4, raton.y - 9, a2, 18, 4); ctx.fill(); }
        else ctx.fillRect(W - a2 - 4, raton.y - 9, a2, 18);
        ctx.fillStyle = "#e6eaf2";
        ctx.fillText(etiq2, W - a2 + 2, raton.y);
      }
    }

    function actualizarDOM() {
      var p = $("#cot-precio"), ch = $("#cot-cambio");
      var primera = serie[0] ? serie[0].o : viva.o;
      var cambio = (viva.c / primera - 1) * 100;
      if (p) p.textContent = viva.c.toFixed(2);
      if (ch) {
        ch.textContent = (cambio >= 0 ? "+" : "") + cambio.toFixed(2) + "%";
        ch.classList.toggle("negativo", cambio < 0);
      }
      var map = { "#ohlc-o": viva.o, "#ohlc-h": viva.h, "#ohlc-l": viva.l, "#ohlc-c": viva.c };
      for (var k in map) {
        var el = $(k);
        if (el) el.textContent = map[k].toFixed(2);
      }
    }

    function pasoTiempo(dt) {
      progreso += dt / INTERVALO;
      /* la vela viva 'respira' */
      var deriva = 0.0009 + (Math.random() - 0.5) * 0.0016;
      viva.c = viva.c * (1 + deriva);
      viva.h = Math.max(viva.h, viva.c);
      viva.l = Math.min(viva.l, viva.c);
      if (progreso >= 1) {
        progreso -= 1;
        serie.push({ o: viva.o, h: viva.h, l: viva.l, c: viva.c });
        if (serie.length > MAX) serie.shift();
        viva = nuevaVela(serie[serie.length - 1].c);
        actualizarDOM();
      }
    }

    medir();
    if (reduceMov) { dibujar(); actualizarDOM(); return; }

    var corriendo = true;
    document.addEventListener("visibilitychange", function () {
      corriendo = !document.hidden; ultimoT = performance.now();
      if (corriendo) requestAnimationFrame(bucle);
    });
    function bucle(t) {
      if (!corriendo) return;
      var dt = Math.min(64, t - ultimoT || 16);
      ultimoT = t;
      pasoTiempo(dt);
      dibujar();
      requestAnimationFrame(bucle);
    }
    requestAnimationFrame(bucle);

    canvas.addEventListener("mousemove", function (e) {
      var r = canvas.getBoundingClientRect();
      raton = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    canvas.addEventListener("mouseleave", function () { raton = null; });
    window.addEventListener("resize", function () { medir(); dibujar(); });
  }

  /* ============ 2. Ticker ============ */
  function renderTicker() {
    var pista = $("#ticker-pista");
    if (!pista || !D.ticker) return;
    var flecha = {
      sube: '<svg class="tic-flecha" viewBox="0 0 10 10"><path d="M5 1 9 8H1Z" fill="currentColor"/></svg>',
      baja: '<svg class="tic-flecha" viewBox="0 0 10 10"><path d="M5 9 1 2h8Z" fill="currentColor"/></svg>',
      plano: '<svg class="tic-flecha" viewBox="0 0 10 10"><rect x="1" y="4.4" width="8" height="1.4" fill="currentColor"/></svg>'
    };
    var html = D.ticker.map(function (it) {
      return '<span class="ticker-item ' + (it.signo || "plano") + '">' + flecha[it.signo] +
        '<span>' + esc(it.simbolo) + '</span><span class="valor">' + esc(it.valor) + '</span>' +
        '<span class="detalle">' + esc(it.detalle) + '</span></span>';
    }).join("");
    pista.innerHTML = html + html; /* duplicado para bucle continuo */
  }

  /* ============ 3. Proyectos en producción ============ */
  var verTodo = false;
  function renderProduccion() {
    var grid = $("#grid-produccion");
    if (!grid || !D.produccion) return;
    var lista = verTodo ? D.produccion : D.produccion.slice(0, 6);
    grid.innerHTML = lista.map(function (p) {
      return '<article class="tarjeta" data-reveal>' +
        '<div class="tarjeta-cabecera">' +
        '<h3 class="tarjeta-nombre">' + esc(p.nombre) + '</h3>' +
        '<span class="estado estado-produccion">En producción</span>' +
        "</div>" +
        '<p class="tarjeta-desc">' + esc(p.descripcion) + "</p>" +
        '<ul class="chips-tech">' + (p.tecnologias || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<div class="tarjeta-pie">' +
        '<a class="abrir-app" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
        'Abrir app <svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></g></svg></a>' +
        (p.repo ? '<a class="btn btn-fantasma btn-chico" href="' + esc(p.repo) + '" target="_blank" rel="noopener">Código</a>' : "") +
        "</div></article>";
    }).join("");
    vincularDinamico(grid);
    var btn = $("#btn-mas-proyectos");
    if (btn) {
      btn.hidden = D.produccion.length <= 6;
      var flechaAb = verTodo ? "180deg" : "0deg";
      btn.style.display = D.produccion.length <= 6 ? "none" : "";
      btn.querySelector("span") && 0;
      btn.innerHTML = (verTodo ? "Mostrar solo destacados" : "Mostrar todo el portafolio (" + D.produccion.length + ")") +
        '<svg viewBox="0 0 24 24" style="transform:rotate(' + flechaAb + ')"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></g></svg>';
      btn.onclick = function () {
        verTodo = !verTodo;
        renderProduccion();
        observarRevelaciones();
      };
    }
  }

  /* ============ 4. Roadmap ============ */
  var ETAPAS = {
    diseno: ["Diseño", "estado-proximo"],
    desarrollo: ["En desarrollo", "estado-desarrollo"],
    pruebas: ["En pruebas", "estado-desarrollo"],
    beta: ["Beta interna", "estado-proximo"]
  };
  function renderRoadmap() {
    var ol = $("#roadmap");
    if (!ol || !D.desarrollo) return;
    ol.innerHTML = D.desarrollo.map(function (f) {
      var et = ETAPAS[f.etapa] || ETAPAS.desarrollo;
      return '<li class="fase-item" data-reveal>' +
        '<span class="fase-punto" aria-hidden="true"></span>' +
        '<div class="fase-cabecera">' +
        '<div class="fase-titulo"><h3>' + esc(f.nombre) + '</h3><span class="estado ' + et[1] + '">' + et[0] + "</span></div>" +
        '<div class="fase-meta"><span>' + esc(f.meta || "") + "</span><span>actualizado " + esc(f.actualizado || "") + "</span></div>" +
        "</div>" +
        "<p>" + esc(f.descripcion) + "</p>" +
        '<div class="progreso">' +
        '<div class="progreso-fila"><span>AVANCE</span><b>' + parseInt(f.avance, 10) + "%</b></div>" +
        '<div class="progreso-pista"><i class="progreso-relleno" data-avance="' + parseInt(f.avance, 10) + '"></i></div>' +
        "</div>" +
        '<div class="fase-enlaces">' +
        (f.repo ? '<a class="btn btn-fantasma btn-chico" href="' + esc(f.repo) + '" target="_blank" rel="noopener">Ver repositorio</a>' : "") +
        '<a class="btn btn-fantasma btn-chico no-disponible" href="#registro">Aviso de lanzamiento</a>' +
        "</div></li>";
    }).join("");
    vincularDinamico(ol);
  }

  /* ============ 5. Descargas con filtros ============ */
  var ICONOS = {
    web: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18Z"/></g></svg>',
    android: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="8" width="14" height="11" rx="3.5"/><line x1="8" y1="4.5" x2="9.4" y2="7"/><line x1="16" y1="4.5" x2="14.6" y2="7"/><circle cx="9.4" cy="13" r="0.9" fill="currentColor"/><circle cx="14.6" cy="13" r="0.9" fill="currentColor"/></g></svg>',
    escritorio: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/></g></svg>'
  };
  function renderDescargas() {
    var grid = $("#grid-descargas");
    if (!grid || !D.descargas) return;
    grid.innerHTML = D.descargas.map(function (a) {
      var ic = ICONOS[a.tipo] || ICONOS.web;
      var primario = a.tipo === "web"
        ? '<a class="btn btn-primario btn-chico" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.urlTexto || "Abrir app") + "</a>"
        : (a.aviso
          ? '<button type="button" class="btn btn-primario btn-chico no-disponible" data-aviso="' + esc(a.aviso) + '">Paquete próximamente</button>'
          : '<a class="btn btn-primario btn-chico" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.urlTexto || "Descargar") + "</a>");
      var secundario = a.tipo !== "web" && a.url
        ? '<a class="btn btn-fantasma btn-chico" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.urlTexto || "Repositorio") + "</a>" : "";
      return '<article class="tarjeta tarjeta-descarga" data-filtro-tipo="' + esc(a.tipo) + '" data-reveal>' +
        '<div class="desc-cabecera"><span class="desc-icono">' + ic + "</span>" +
        '<div><h3 class="tarjeta-nombre">' + esc(a.nombre) + '</h3><div class="desc-meta"><span>versión <b>' + esc(a.version) + "</b></span><span>" + esc(a.tamano) + "</span></div></div></div>" +
        (a.aviso ? '<p class="tarjeta-desc">' + esc(a.aviso) + "</p>" : "") +
        '<div class="tarjeta-pie acciones-descarga">' + primario + secundario + "</div></article>";
    }).join("");
    vincularDinamico(grid);
  }
  function iniciarFiltros() {
    $$(".filtro").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".filtro").forEach(function (x) { x.classList.remove("activo"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("activo"); b.setAttribute("aria-pressed", "true");
        var f = b.dataset.filtro;
        $$("#grid-descargas .tarjeta-descarga").forEach(function (c) {
          c.hidden = !(f === "todos" || c.dataset.filtroTipo === f);
        });
      });
    });
  }

  /* ============ 6. Revelación al hacer scroll + barras ============ */
  function observarRevelaciones() {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("revelado");
        $$(".progreso-relleno", e.target).forEach(function (barra) {
          barra.style.width = (barra.dataset.avance || 0) + "%";
        });
        io.unobserve(e.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    $$("[data-reveal]:not(.revelado)").forEach(function (el) { io.observe(el); });
  }

  /* ============ 7. Contadores animados ============ */
  function iniciarContadores() {
    var stats = D.estadisticas || {};
    var mapa = [
      ["proyectos-produccion", stats.produccion],
      ["proyectos-desarrollo", stats.desarrollo],
      ["releases-publicados", stats.descargas],
      ["disponibilidad", stats.disponibilidad]
    ];
    var bs = $$(".hero-stats b[data-contador]");
    [bs[0], bs[1], bs[2], bs[3]].forEach(function (b, i) {
      if (b && mapa[i] && mapa[i][1] != null) b.dataset.contador = mapa[i][1];
    });
    var io = new IntersectionObserver(function (ent) {
      ent.forEach(function (e) {
        if (!e.isIntersecting) return;
        animar(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    bs.forEach(function (b) { io.observe(b); });

    function animar(el) {
      var destino = parseFloat(el.dataset.contador) || 0;
      var decimales = parseInt(el.dataset.decimales || "0", 10);
      var sufijo = el.dataset.sufijo || "";
      if (reduceMov) { el.textContent = destino.toFixed(decimales) + sufijo; return; }
      var t0 = null, dur = 1500;
      function frame(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (destino * eased).toFixed(decimales) + sufijo;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
  }

  /* ============ 8. Navbar: scroll, progreso, scrollspy, menú ============ */
  function iniciarNavbar() {
    var nav = $("#navbar"), prog = $("#progreso-scroll"), arriba = $("#volver-arriba");
    function alScroll() {
      var y = window.scrollY;
      nav.classList.toggle("desplazado", y > 8);
      if (prog) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      }
      if (arriba) arriba.classList.toggle("visible", y > 620);
    }
    window.addEventListener("scroll", alScroll, { passive: true });
    alScroll();

    var secciones = ["inicio", "produccion", "desarrollo", "descargas", "nosotros", "registro"]
      .map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var enlaces = $$("#nav-links a");
    var spy = new IntersectionObserver(function (ent) {
      ent.forEach(function (e) {
        if (!e.isIntersecting) return;
        enlaces.forEach(function (a) {
          a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach(function (s) { spy.observe(s); });

    var menu = $("#btn-menu"), links = $("#nav-links");
    if (menu) {
      menu.addEventListener("click", function () {
        var abierto = links.classList.toggle("abierto");
        menu.setAttribute("aria-expanded", abierto ? "true" : "false");
      });
      $$("a", links).forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("abierto");
          menu.setAttribute("aria-expanded", "false");
        });
      });
    }
    if (arriba) arriba.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMov ? "auto" : "smooth" }); });
  }

  /* ============ 9. Tema claro/oscuro ============ */
  function iniciarTema() {
    var btn = $("#btn-tema");
    var guardado = null;
    try { guardado = localStorage.getItem("rac-tema"); } catch (e) {}
    var inicial = guardado || "oscuro"; /* el modo oscuro es la identidad del estudio */
    document.documentElement.dataset.theme = inicial;
    if (btn) {
      btn.addEventListener("click", function () {
        var actual = document.documentElement.dataset.theme === "claro" ? "claro" : "oscuro";
        var nuevo = actual === "claro" ? "oscuro" : "claro";
        document.documentElement.dataset.theme = nuevo;
        try { localStorage.setItem("rac-tema", nuevo); } catch (e) {}
        mostrarToast("Tema " + (nuevo === "claro" ? "claro" : "oscuro") + " activado", "info", 2200);
      });
    }
  }

  /* ============ 10. Tilt 3D + brillo en tarjetas ============ */
  function vincularDinamico(scope) {
    if (!cursorFino || reduceMov) return;
    $$(".tarjeta", scope).forEach(function (t) {
      t.addEventListener("pointermove", function (e) {
        var r = t.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        t.style.setProperty("--mx", (px * 100) + "%");
        t.style.setProperty("--my", (py * 100) + "%");
        t.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * 5) + "deg) rotateY(" + ((px - 0.5) * 5) + "deg) translateY(-6px)";
      });
      t.addEventListener("pointerleave", function () { t.style.transform = ""; });
    });
  }

  /* ============ 11. Toasts ============ */
  function mostrarToast(texto, tipo, dur) {
    var zona = $("#toasts");
    if (!zona) return;
    var t = document.createElement("div");
    t.className = "toast " + (tipo || "");
    t.textContent = texto;
    zona.appendChild(t);
    setTimeout(function () {
      t.classList.add("salir");
      setTimeout(function () { t.remove(); }, 450);
    }, dur || 4200);
  }

  /* ============ 12. Formulario de registro ============ */
  function iniciarFormulario() {
    var form = $("#form-registro");
    if (!form) return;
    var estado = $("#registro-estado"), respaldo = $("#registro-respaldo");
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = $("#campo-nombre").value.trim();
      var email = $("#campo-email").value.trim();
      var interes = $("#campo-interes").value;
      var mensaje = ($("#campo-mensaje").value || "").trim();
      respaldo.hidden = true;
      estado.className = "form-estado";
      estado.textContent = "";

      var invalido = null;
      if (nombre.length < 2) invalido = $("#campo-nombre");
      else if (!emailOk.test(email)) invalido = $("#campo-email");
      if (invalido) {
        invalido.classList.add("invalido");
        invalido.focus();
        estado.className = "form-estado error";
        estado.textContent = "Revisa el campo marcado: nombre y un correo válido son necesarios.";
        setTimeout(function () { invalido.classList.remove("invalido"); }, 2600);
        return;
      }

      var boton = $("#btn-registro");
      boton.classList.add("cargando");
      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: nombre, email: email, interes: interes, mensaje: mensaje })
      }).then(function (r) {
        return r.json().catch(function () { return { ok: false, codigo: "RESPUESTA_INVALIDA" }; });
      }).then(function (datos) {
        boton.classList.remove("cargando");
        if (datos && datos.ok) {
          estado.className = "form-estado exito";
          estado.textContent = datos.mensaje || "Registro recibido. Bienvenido al círculo de lanzamientos.";
          form.reset();
          mostrarToast("Registro guardado. ¡Bienvenido!", "exito");
          if (!reduceMov) lanzarConfeti();
        } else if (datos && datos.codigo === "ALMACENAMIENTO_NO_CONFIGURADO") {
          estado.className = "form-estado info";
          estado.textContent = datos.mensaje || "El registro en línea se activará próximamente.";
          respaldo.hidden = false;
          var enlace = $("#enlace-respaldo");
          if (enlace) enlace.href = "mailto:" + (D.marca ? D.marca.correo : "reidelalcantarac@gmail.com") +
            "?subject=" + encodeURIComponent("Registro en RAC Solutions") +
            "&body=" + encodeURIComponent("Nombre: " + nombre + "\nCorreo: " + email + "\nInterés: " + interes + "\nMensaje: " + mensaje);
          mostrarToast("Escríbenos por correo mientras activamos el registro en línea", "info");
        } else {
          estado.className = "form-estado error";
          estado.textContent = (datos && datos.mensaje) || "No se pudo completar el registro. Inténtalo de nuevo.";
          mostrarToast("No se pudo completar el registro", "error");
        }
      }).catch(function () {
        boton.classList.remove("cargando");
        estado.className = "form-estado error";
        estado.textContent = "Problema de conexión con el servicio de registro.";
        mostrarToast("Problema de conexión", "error");
      });
    });
  }

  /* ============ 13. Confeti ============ */
  function lanzarConfeti() {
    var cv = $("#confeti");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    var colores = ["#2962ff", "#00e0ff", "#26a69a", "#ffffff", "#f0a92e"];
    var partes = [];
    for (var i = 0; i < 110; i++) {
      partes.push({
        x: cv.width / 2 + (Math.random() - 0.5) * 60,
        y: cv.height * 0.62,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 12 - 4,
        w: 4 + Math.random() * 6, h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        col: colores[i % colores.length]
      });
    }
    var t0 = performance.now();
    function dib(t) {
      var dt = (t - t0) / 1000;
      ctx.clearRect(0, 0, cv.width, cv.height);
      var vivos = 0;
      partes.forEach(function (p) {
        p.x += p.vx; p.vy += 0.32; p.y += p.vy; p.rot += p.vr;
        if (p.y < cv.height + 20) vivos++;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.col; ctx.globalAlpha = 0.92;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (vivos > 0 && dt < 3) requestAnimationFrame(dib);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    }
    requestAnimationFrame(dib);
  }

  /* ============ 14. Cursor personalizado ============ */
  function iniciarCursor() {
    if (!cursorFino || reduceMov) return;
    document.body.classList.add("cursor-fino");
    var punto = $("#cursor-punto"), aro = $("#cursor-aro");
    var x = -100, y = -100, ax = -100, ay = -100;
    document.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; });
    document.addEventListener("mouseover", function (e) {
      var objetivo = e.target.closest("a,button,input,select,textarea,#grafico");
      aro.classList.toggle("encima", !!objetivo);
    });
    (function mover() {
      ax += (x - ax) * 0.16; ay += (y - ay) * 0.16;
      punto.style.transform = "translate(" + (x - 3.5) + "px," + (y - 3.5) + "px)";
      aro.style.transform = "translate(" + (ax - 17) + "px," + (ay - 17) + "px)";
      requestAnimationFrame(mover);
    })();
  }

  /* ============ 15. Avisos "próximamente" ============ */
  function iniciarAvisos() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-aviso]");
      if (!b) return;
      e.preventDefault();
      mostrarToast(b.dataset.aviso, "info", 6500);
    });
  }

  /* ============ 16. Año del pie ============ */
  function iniciarAnio() {
    var a = $("#anio");
    if (a) a.textContent = new Date().getFullYear();
  }

  /* ============ 17. Service Worker (PWA) ============ */
  function registrarSW() {
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    }
  }

  /* ============ Arranque ============ */
  document.addEventListener("DOMContentLoaded", function () {
    renderTicker();
    renderProduccion();
    renderRoadmap();
    renderDescargas();
    iniciarFiltros();
    iniciarContadores();
    iniciarNavbar();
    iniciarTema();
    iniciarFormulario();
    iniciarAvisos();
    iniciarAnio();
    iniciarCursor();
    iniciarGrafico();
    observarRevelaciones();
    registrarSW();
  });
})();
