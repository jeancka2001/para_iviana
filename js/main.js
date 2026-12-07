(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), CONFIG);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fotosVisor = []; // {src, texto}

  /* ---------- Fotos con respaldo si no existen ---------- */
  function foto(src, texto = "", pos = "") {
    const box = document.createElement("div");
    box.className = "foto";
    const img = new Image();
    img.alt = texto;
    img.loading = "lazy";
    img.decoding = "async";
    img.src = src;
    if (pos) img.style.objectPosition = pos;
    img.onerror = () => {
      box.classList.add("foto--vacia");
      box.innerHTML = `<span>♥</span><small>Agrega<br>${src}</small>`;
    };
    img.onload = () => {
      const i = fotosVisor.push({ src, texto }) - 1;
      box.classList.add("foto--ok");
      box.addEventListener("click", () => abrirVisor(i));
    };
    box.appendChild(img);
    return box;
  }

  /* ---------- Textos ---------- */
  $$("[data-txt]").forEach((el) => {
    const v = get(el.dataset.txt);
    if (v !== undefined) el.textContent = v;
  });
  $$("[data-foto]").forEach((el) => {
    const base = el.dataset.foto.replace(/\.[^.]+$/, "");
    el.appendChild(foto(get(el.dataset.foto), CONFIG.ella, get(base + ".pos")));
  });
  document.title = `Para ${CONFIG.ella} ♥`;

  const parrafos = (arr) =>
    arr.map((p, i) => `<p class="parrafo revelar" style="--d:${i * 0.15}s">${p}</p>`).join("");

  // Portada
  const pf = new Image();
  pf.onload = () => {
    const pfEl = $("#portadaFoto");
    pfEl.style.backgroundImage = `url("${CONFIG.portada.foto}")`;
    if (CONFIG.portada.pos) pfEl.style.backgroundPosition = CONFIG.portada.pos;
  };
  pf.src = CONFIG.portada.foto;

  // Cómo empezó
  $("#inicioParrafos").innerHTML = parrafos(CONFIG.comoEmpezo.texto);

  // Texto que se ilumina
  const sdTexto = $("#sinDecirloTexto");
  sdTexto.innerHTML = CONFIG.sinDecirlo.texto
    .split(" ")
    .map((w) => `<span>${w}</span>`)
    .join(" ");
  const sdPalabras = $$("span", sdTexto);

  // Línea del tiempo
  const lista = $("#tiempoLista");
  let lado = 0;
  CONFIG.recuerdos.forEach((r) => {
    if (r.capitulo) {
      const cap = document.createElement("div");
      cap.className = "capitulo revelar";
      cap.innerHTML = `<span class="capitulo__nombre">${r.capitulo}</span><span class="script capitulo__sub">${r.subtitulo || ""}</span>`;
      lista.appendChild(cap);
      lado = 0;
      return;
    }
    const der = lado++ % 2 === 1;
    const item = document.createElement("article");
    item.className = `recuerdo revelar ${der ? "der desde-der" : "desde-izq"}${r.foto ? "" : " recuerdo--texto"}`;
    item.innerHTML = `
      <div class="recuerdo__punto">♥</div>
      <div class="recuerdo__tarjeta">
        ${r.foto ? '<div class="recuerdo__foto"></div>' : ""}
        <div class="recuerdo__cuerpo">
          <span class="recuerdo__fecha">${r.fecha}</span>
          <h3>${r.titulo}</h3>
          <p>${r.texto}</p>
        </div>
      </div>`;
    if (r.foto) $(".recuerdo__foto", item).appendChild(foto(r.foto, r.titulo, r.pos));
    lista.appendChild(item);
  });

  // Cosas que nos delatan (horizontal)
  const pista = $("#pista");
  CONFIG.delatan.cosas.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "d-card";
    card.style.setProperty("--r", `${i % 2 ? 2 : -2}deg`);
    card.innerHTML = `<span class="d-card__num">${String(i + 1).padStart(2, "0")}</span>
      <span class="d-card__icono">${c.icono}</span><p>${c.texto}</p>`;
    pista.appendChild(card);
  });

  // Álbum
  const collage = $("#collage");
  CONFIG.collage.fotos.forEach((f, i) => {
    const p = document.createElement("figure");
    p.className = "polaroid revelar collage__item";
    p.style.setProperty("--rot", `${[-5, 3, -3, 5][i % 4]}deg`);
    p.style.setProperty("--d", `${i * 0.12}s`);
    p.appendChild(foto(f.foto, f.texto, f.pos));
    const c = document.createElement("figcaption");
    c.className = "script";
    c.textContent = f.texto;
    p.appendChild(c);
    collage.appendChild(p);
  });

  // Razones
  const razones = $("#razones");
  CONFIG.razones.forEach((t, i) => {
    const b = document.createElement("button");
    b.className = "razon revelar";
    b.style.setProperty("--d", `${(i % 3) * 0.1}s`);
    b.innerHTML = `
      <span class="razon__in">
        <span class="razon__cara razon__frente"><b>${String(i + 1).padStart(2, "0")}</b><i>♥</i></span>
        <span class="razon__cara razon__atras">${t}</span>
      </span>`;
    b.addEventListener("click", () => b.classList.toggle("volteada"));
    razones.appendChild(b);
  });

  // Promesas
  $("#promesas").innerHTML = CONFIG.promesas.lista
    .map((p, i) => `<li class="revelar" style="--d:${i * 0.12}s"><span>♥</span>${p}</li>`)
    .join("");

  // Carta
  $("#cartaParrafos").innerHTML = CONFIG.carta.parrafos.map((p) => `<p>${p}</p>`).join("");
  const sobre = $("#sobre");
  const abrirSobre = () => {
    if (sobre.classList.contains("abierto")) return;
    sobre.classList.add("abierto");
    $("#sobreAyuda").textContent = "♥";
    lluviaCorazones(40);
    setTimeout(() => sobre.classList.add("leida"), reduceMotion ? 0 : 1500);
  };
  sobre.addEventListener("click", abrirSobre);
  sobre.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && abrirSobre());

  // Antes de preguntar
  $("#antesParrafos").innerHTML = parrafos(CONFIG.antesDePreguntar.texto);

  // Fecha final
  const inicio = new Date(CONFIG.fechaInicio);
  $("#fechaTexto").textContent = inicio.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

  /* ---------- La pregunta ---------- */
  const botones = $("#botones");
  const btnSi = $("#btnSi");
  const btnNo = $("#btnNo");
  const notaNo = $("#notaNo");
  let intentos = 0;

  function solapa(a, b, margen = 16) {
    return !(a.right + margen < b.left || a.left - margen > b.right || a.bottom + margen < b.top || a.top - margen > b.bottom);
  }

  function huir(e) {
    if (e) e.preventDefault();
    if (!btnNo.isConnected) return;
    intentos++;
    const textos = CONFIG.pregunta.noTextos;
    const escala = 1 - intentos * 0.14;

    btnSi.style.setProperty("--s", Math.min(1.9, 1 + intentos * 0.15));

    if (escala < 0.3) {
      btnNo.classList.add("desaparece");
      botones.classList.add("solo-si");
      setTimeout(() => btnNo.remove(), 400);
      notaNo.textContent = CONFIG.pregunta.sinNo;
      return;
    }

    btnNo.textContent = textos[Math.min(intentos - 1, textos.length - 1)];
    btnNo.style.setProperty("--s", escala);

    // Moverlo a otro lugar del área sin taparse con el "Sí"
    const area = botones.getBoundingClientRect();
    const b = btnNo.getBoundingClientRect();
    const si = btnSi.getBoundingClientRect();
    let x, y;
    for (let k = 0; k < 25; k++) {
      x = Math.random() * Math.max(0, area.width - b.width);
      y = Math.random() * Math.max(0, area.height - b.height);
      const r = { left: area.left + x, top: area.top + y, right: area.left + x + b.width, bottom: area.top + y + b.height };
      if (!solapa(r, si) && Math.hypot(area.left + x - b.left, area.top + y - b.top) > 70) break;
    }
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
  }
  btnNo.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && huir());
  btnNo.addEventListener("click", huir);

  const respuesta = $("#respuesta");
  const fechaSi = (d) =>
    `Dijiste que sí el ${d.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })} a las ${d.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })} ✨`;

  btnSi.addEventListener("click", () => {
    const ahora = new Date();
    try { localStorage.setItem("dijoQueSi", ahora.toISOString()); } catch {}
    $("#respuestaFecha").textContent = fechaSi(ahora);
    respuesta.hidden = false;
    requestAnimationFrame(() => respuesta.classList.add("abierto"));
    lluviaCorazones(90);
  });
  $("#respuestaCerrar").addEventListener("click", () => {
    respuesta.classList.remove("abierto");
    setTimeout(() => (respuesta.hidden = true), 500);
    notaNo.textContent = "💜 " + $("#respuestaFecha").textContent;
  });
  try {
    const previo = localStorage.getItem("dijoQueSi");
    if (previo) notaNo.textContent = "💜 " + fechaSi(new Date(previo));
  } catch {}

  /* ---------- Contador ---------- */
  function tick() {
    let s = Math.max(0, Math.floor((Date.now() - inicio) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    $("#cDias").textContent = d.toLocaleString("es");
    $("#cHoras").textContent = h;
    $("#cMin").textContent = m;
    $("#cSeg").textContent = s;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Bienvenida + música ---------- */
  // Música de fondo (Coming Up Roses)
  const dango = new Audio();
  let fondoEstabaSonando = false;
  const btnFondo = $("#btnFondo");
  const audio = $("#audio");
  const btnMusica = $("#btnMusica");
  const VOL = 0.6;
  let fondoListo = false;
  if (CONFIG.musica) {
    audio.src = CONFIG.musica;
    audio.addEventListener("canplay", () => { fondoListo = true; btnMusica.hidden = false; btnFondo.hidden = false; }, { once: true });
  }
  function fundido(a, hasta, ms, alFinal) {
    const desde = a.volume, t0 = performance.now();
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / ms);
      a.volume = desde + (hasta - desde) * p;
      if (p < 1) requestAnimationFrame(paso); else if (alFinal) alFinal();
    };
    requestAnimationFrame(paso);
  }
  const tocarFondo = () => {
    if (!fondoListo && !CONFIG.musica) return;
    audio.volume = 0;
    audio.play().then(() => fundido(audio, VOL, 2500)).catch(() => {});
  };
  const pausarFondo = () => fundido(audio, 0, 600, () => audio.pause());
  const alternarFondo = () => {
    if (audio.paused) { fondoEstabaSonando = false; if (!dango.paused) dango.pause(); tocarFondo(); }
    else pausarFondo();
  };
  btnMusica.addEventListener("click", alternarFondo);
  btnFondo.addEventListener("click", alternarFondo);
  audio.addEventListener("play", () => {
    btnMusica.classList.add("sonando");
    btnFondo.textContent = "❚❚ Pausar";
    avisoCancion();
  });
  audio.addEventListener("pause", () => {
    btnMusica.classList.remove("sonando");
    btnFondo.textContent = "▶ Escucharla";
  });

  // Cartelito "Sonando: …" la primera vez
  let avisado = false;
  function avisoCancion() {
    if (avisado || !CONFIG.musicaTitulo) return;
    avisado = true;
    const t = document.createElement("div");
    t.className = "aviso-musica";
    t.innerHTML = `<span>♪</span> ${CONFIG.musicaTitulo}`;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("visible"));
    setTimeout(() => { t.classList.remove("visible"); setTimeout(() => t.remove(), 600); }, 4500);
  }

  // Canción de la sección (Dango Daikazoku): pausa el fondo mientras suena
  const btnCancion = $("#btnCancion");
  if (CONFIG.canciones.dango.archivo) {
    dango.src = CONFIG.canciones.dango.archivo;
    dango.addEventListener("canplay", () => (btnCancion.hidden = false), { once: true });
  }
  btnCancion.addEventListener("click", () => {
    if (dango.paused) {
      fondoEstabaSonando = !audio.paused;
      if (fondoEstabaSonando) pausarFondo();
      dango.play().catch(() => {});
    } else {
      dango.pause();
    }
  });
  dango.addEventListener("play", () => (btnCancion.textContent = "❚❚ Pausar"));
  const alTerminarDango = () => {
    btnCancion.textContent = "▶ Escucharla";
    if (fondoEstabaSonando) { fondoEstabaSonando = false; tocarFondo(); }
  };
  dango.addEventListener("pause", alTerminarDango);
  dango.addEventListener("ended", alTerminarDango);

  $("#btnAbrir").addEventListener("click", () => {
    $("#bienvenida").classList.add("fuera");
    document.body.classList.remove("bloqueado");
    if (CONFIG.musica) tocarFondo();
    setTimeout(() => $("#bienvenida").remove(), 1200);
  });

  /* ---------- Corazones ---------- */
  const cont = $("#corazones");
  if (!reduceMotion) {
    for (let i = 0; i < 18; i++) {
      const c = document.createElement("span");
      c.textContent = ["♥", "✦", "☾", "♡", "✧"][i % 5];
      c.style.left = `${Math.random() * 100}%`;
      c.style.fontSize = `${10 + Math.random() * 22}px`;
      c.style.animationDuration = `${9 + Math.random() * 10}s`;
      c.style.animationDelay = `${-Math.random() * 15}s`;
      cont.appendChild(c);
    }
  }
  function lluviaCorazones(n) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const c = document.createElement("span");
      c.className = "lluvia";
      c.textContent = ["💜", "🖤", "🥀", "✦", "♥"][i % 5];
      c.style.left = `${Math.random() * 100}vw`;
      c.style.fontSize = `${12 + Math.random() * 24}px`;
      c.style.animationDuration = `${2.5 + Math.random() * 2.5}s`;
      c.style.animationDelay = `${Math.random() * 1.5}s`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6500);
    }
  }

  /* ---------- Aparecer al hacer scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".revelar").forEach((el) => io.observe(el));

  /* ---------- Efectos ligados al scroll ---------- */
  const horizontal = $("#horizontal");
  const sinDecirlo = $("#sinDecirlo");
  const relleno = $("#tiempoRelleno");
  const barra = $("#progresoBarra");
  const parallax = $$("[data-parallax]");
  const portadaFoto = $("#portadaFoto");
  const portadaContenido = $(".portada__contenido");

  function medirHorizontal() {
    const extra = pista.scrollWidth - innerWidth;
    horizontal.style.height = `${innerHeight + Math.max(0, extra)}px`;
  }
  const progresoSticky = (sec) => {
    const r = sec.getBoundingClientRect();
    return Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight || 1)));
  };

  let pendiente = false;
  function onScroll() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      const y = scrollY;
      const vh = innerHeight;

      barra.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - vh)})`;

      if (!reduceMotion) {
        portadaFoto.style.transform = `translateY(${y * 0.35}px) scale(${1.1 + y * 0.0002})`;
        portadaContenido.style.transform = `translateY(${y * 0.2}px)`;
        portadaContenido.style.opacity = Math.max(0, 1 - y / (vh * 0.7));
        parallax.forEach((el) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--py", `${(r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax)}px`);
        });
      }

      // Palabras que se iluminan
      const encendidas = Math.round(progresoSticky(sinDecirlo) * 1.15 * sdPalabras.length);
      sdPalabras.forEach((w, i) => w.classList.toggle("on", reduceMotion || i < encendidas));

      // Horizontal
      pista.style.transform = `translateX(${-progresoSticky(horizontal) * Math.max(0, pista.scrollWidth - innerWidth)}px)`;

      // Línea del tiempo
      const tr = lista.getBoundingClientRect();
      relleno.style.transform = `scaleY(${Math.min(1, Math.max(0, (vh * 0.6 - tr.top) / tr.height))})`;
    });
  }

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { medirHorizontal(); onScroll(); });
  addEventListener("load", () => { medirHorizontal(); onScroll(); });
  medirHorizontal();
  onScroll();

  /* ---------- Visor de fotos ---------- */
  const visor = $("#visor");
  let actual = 0;
  function abrirVisor(i) {
    actual = i;
    $("#visorImg").src = fotosVisor[i].src;
    $("#visorTxt").textContent = fotosVisor[i].texto;
    visor.hidden = false;
    requestAnimationFrame(() => visor.classList.add("abierto"));
  }
  function cerrarVisor() {
    visor.classList.remove("abierto");
    setTimeout(() => (visor.hidden = true), 300);
  }
  const mover = (d) => abrirVisor((actual + d + fotosVisor.length) % fotosVisor.length);
  $("#visorCerrar").addEventListener("click", cerrarVisor);
  $("#visorPrev").addEventListener("click", (e) => { e.stopPropagation(); mover(-1); });
  $("#visorNext").addEventListener("click", (e) => { e.stopPropagation(); mover(1); });
  visor.addEventListener("click", (e) => e.target === visor && cerrarVisor());
  addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });
})();
