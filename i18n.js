/* ============================================================
   REFORMANU · Conmutador de idioma ES / EN
   - Inyecta un botón (globo) en la cabecera.
   - Traduce los nodos de texto y los placeholders por diccionario.
   - Recuerda el idioma en localStorage.
   ============================================================ */
(function () {
  var DICT = {
    /* --- Navegación / botones --- */
    "Inicio": "Home",
    "Servicios": "Services",
    "Proyectos": "Projects",
    "Garantía": "Guarantee",
    "Nosotros": "About us",
    "Contacto": "Contact",
    "Pedir presupuesto": "Get a quote",
    "Pedir presupuesto gratis": "Get a free quote",
    "Ver detalles": "See details",
    "Pedir presupuesto ": "Get a quote",
    "Ver todos los servicios": "See all services",
    "Ver todos los proyectos": "See all projects",
    "Ver más preguntas frecuentes": "See more FAQs",
    "Enviar solicitud": "Send request",
    "Enlaces": "Links",

    /* --- Hero (home) --- */
    "Empresa local · +10 años de oficio": "Local company · 10+ years of craft",
    "Reformas en Elche y Santa Pola,": "Home renovations in Elche and Santa Pola,",
    "a tu medida": "tailored to you",
    "Baños, cocinas, suelos, reformas integrales e impermeabilización. Equipo propio, trato directo con Manuel y acabados cuidados al detalle.": "Bathrooms, kitchens, floors, full home renovations and waterproofing. Our own team, direct contact with Manuel and finishes cared for down to the detail.",
    "Opiniones verificadas en Google": "Verified reviews on Google",
    "Garantía por escrito": "Written guarantee",
    "En cada obra, sin letra pequeña": "On every job, no small print",

    /* --- Franja de confianza --- */
    "Presupuesto gratuito": "Free quote",
    "Equipo propio, sin subcontratas": "Own team, no subcontractors",
    "Materiales de calidad": "Quality materials",

    /* --- Kickers --- */
    "Qué hacemos": "What we do",
    "Por qué nosotros": "Why us",
    "Cómo trabajamos": "How we work",
    "Obras reales": "Real projects",
    "Dudas frecuentes": "Common questions",
    "Compromiso Reformanu": "The Reformanu promise",
    "Hablemos": "Let's talk",
    "Quiénes somos": "Who we are",
    "El equipo": "The team",
    "Cómo funciona": "How it works",
    "Qué cubre": "What it covers",
    "Duerme tranquilo": "Rest easy",
    "Y también": "And also",
    "Canales directos": "Direct channels",
    "Tu próxima reforma": "Your next renovation",
    "Trato directo con Manuel": "Direct contact with Manuel",

    /* --- Encabezados de sección --- */
    "Reformas, de la idea a la entrega": "Renovations, from idea to handover",
    "Trabajamos con equipo propio en baños, cocinas, suelos, reformas integrales e impermeabilización. Cada obra, a tu medida.": "We work with our own team on bathrooms, kitchens, floors, full renovations and waterproofing. Every job, tailored to you.",
    "Lo que nos diferencia": "What sets us apart",
    "El mismo método en cada obra": "The same method on every job",
    "El acabado, a la vista": "The finish, on full display",
    "Sin retoques: reformas terminadas por nuestro equipo. Así queda, y así se hace.": "No retouching: finished renovations by our team. This is how it looks, and how it's done.",
    "Preguntas frecuentes": "Frequently asked questions",
    "Más servicios": "More services",
    "Resolvemos toda la obra con el mismo cuidado y un único responsable.": "We handle the whole job with the same care and a single person in charge.",

    /* --- Servicios (tarjetas home) --- */
    "Reforma integral": "Full home renovation",
    "Tu vivienda nueva sin cambiar de casa: distribución, instalaciones, acabados y un único interlocutor.": "A brand-new home without moving: layout, installations, finishes and a single point of contact.",
    "Reforma de baño": "Bathroom renovation",
    "Cambiamos tu baño entero, en plazos cortos: alicatado, sanitarios, mampara y mobiliario.": "We renovate your whole bathroom, in short timeframes: tiling, fixtures, shower screen and furniture.",
    "Reforma de cocina": "Kitchen renovation",
    "Renovamos tu cocina con muebles a medida, encimera, electrodomésticos integrados y acabados resistentes.": "We renew your kitchen with custom units, worktop, built-in appliances and hard-wearing finishes.",
    "Impermeabilización y humedades": "Waterproofing & damp",
    "Localizamos el origen de la humedad y aplicamos la solución duradera en terrazas, fachadas y cubiertas.": "We find the source of the damp and apply the lasting fix on terraces, façades and roofs.",
    "Suelos": "Floors",
    "Cambia de suelo sin obras eternas: porcelánico, laminado, vinílico y tarima, bien nivelado y rematado.": "Change your floor without endless works: porcelain, laminate, vinyl and wood, well levelled and finished.",
    "Escaleras": "Staircases",
    "Reforma y revestimiento de escaleras para comunidades y viviendas particulares.": "Staircase renovation and cladding for communities and private homes.",
    "Vallas y cerramientos": "Fences & enclosures",
    "Vallados, cerramientos de terraza y obra exterior para comunidades, chalets y parcelas.": "Fencing, terrace enclosures and exterior work for communities, villas and plots.",
    "Otros servicios": "Other services",
    "Pintura, pladur, fontanería, electricidad y pequeños trabajos de albañilería con el mismo cuidado.": "Painting, plasterboard, plumbing, electrical and small masonry jobs with the same care.",

    /* --- Diferenciadores (home) --- */
    "Hablas siempre con la misma persona, de la visita a la entrega. Sin intermediarios ni comerciales.": "You always speak with the same person, from the visit to the handover. No middlemen, no salespeople.",
    "Los mismos oficiales de principio a fin de la obra: plazos que se cumplen y un acabado coherente.": "The same tradespeople from start to finish: deadlines that are met and a consistent finish.",
    "Todo por escrito, con garantía": "Everything in writing, with a guarantee",
    "Presupuesto detallado, materiales y plazos por escrito. Entregamos la obra contigo y con garantía.": "Detailed quote, materials and timeframes in writing. We hand over the job with you and with a guarantee.",

    /* --- Método --- */
    "Visita y toma de medidas": "Visit and measurements",
    "Visitamos tu vivienda, valoramos el estado real y resolvemos tus dudas.": "We visit your home, assess its real condition and answer your questions.",
    "Presupuesto definitivo": "Final quote",
    "Te entregamos el presupuesto definitivo por escrito, claro y detallado.": "We give you the final quote in writing, clear and detailed.",
    "Ejecución de la obra": "Carrying out the work",
    "Realizamos la reforma con equipo propio, respetando los plazos acordados.": "We carry out the renovation with our own team, respecting the agreed timeframes.",
    "Entrega y revisión": "Handover and review",
    "Revisamos la obra contigo y te entregamos el trabajo con garantía.": "We review the work with you and hand it over with a guarantee.",
    "Valoramos el estado real de tu vivienda y resolvemos tus dudas.": "We assess the real condition of your home and answer your questions.",
    "Te lo entregamos por escrito, claro y detallado.": "We give it to you in writing, clear and detailed.",
    "Con equipo propio, respetando los plazos acordados.": "With our own team, respecting the agreed timeframes.",
    "Revisamos la obra contigo y entregamos con garantía.": "We review the work with you and hand over with a guarantee.",

    /* --- Galería (home) --- */
    "Reforma de baño · Elche": "Bathroom renovation · Elche",
    "Cocina en negro mate · Elche": "Matte black kitchen · Elche",
    "Ducha de obra · Santa Pola": "Walk-in shower · Santa Pola",
    "Solado porcelánico · Alicante": "Porcelain flooring · Alicante",

    /* --- FAQ (home) --- */
    "¿Cuánto cuesta una reforma con vosotros?": "How much does a renovation with you cost?",
    "Cada obra es distinta: visitamos tu vivienda, tomamos medidas y te damos un presupuesto definitivo por escrito, sin sorpresas a mitad de obra.": "Every job is different: we visit your home, take measurements and give you a final written quote, with no surprises mid-job.",
    "¿Cuánto tarda una reforma?": "How long does a renovation take?",
    "Depende del alcance. En el presupuesto te indicamos el plazo de ejecución y lo respetamos: trabajamos con equipo propio, sin esperas entre gremios.": "It depends on the scope. The quote states the completion time and we stick to it: we work with our own team, with no waits between trades.",
    "¿Tengo que pagar algo por la visita o el presupuesto?": "Do I have to pay for the visit or the quote?",
    "No. La visita, la toma de medidas y el presupuesto son gratuitos y sin compromiso.": "No. The visit, measurements and quote are free and with no obligation.",
    "¿Qué garantía tengo de que se cumplirá lo acordado?": "What guarantee do I have that what we agreed will be honoured?",
    "Todo queda por escrito: partidas, materiales, plazos y garantía. Entregamos la obra contigo, revisándola juntos.": "Everything is in writing: items, materials, timeframes and guarantee. We hand over the job with you, reviewing it together.",
    "¿Puedo elegir yo los materiales y acabados?": "Can I choose the materials and finishes myself?",
    "Sí. Te asesoramos con opciones de calidad y decides tú; si lo prefieres, te acompañamos a elegirlos.": "Yes. We advise you with quality options and you decide; if you prefer, we come with you to choose them.",

    /* --- Banner CTA --- */
    "Te entregamos las llaves": "We hand you the keys",
    "cuando está perfecto": "when it's perfect",
    "Cuidamos tu proyecto. Te respondemos con un presupuesto orientativo en menos de 24h, sin compromiso.": "We look after your project. We reply with a ballpark quote in under 24h, no obligation.",
    "¿Tienes un proyecto": "Do you have a project",
    "en mente": "in mind",
    "Cuéntanoslo y te respondemos con un presupuesto orientativo en menos de 24h, sin compromiso.": "Tell us about it and we'll reply with a ballpark quote in under 24h, no obligation.",
    "¿Quieres un resultado": "Want a result",
    "así en tu casa": "like this at home",
    "Cuéntanos tu proyecto y te respondemos con una valoración orientativa en menos de 24h, sin compromiso.": "Tell us about your project and we'll reply with a ballpark assessment in under 24h, no obligation.",

    /* --- Contacto --- */
    "¿Hablamos de tu reforma?": "Shall we talk about your renovation?",
    "Cuéntanos qué tienes en mente. Te respondemos en menos de 24h con una primera valoración, sin compromiso.": "Tell us what you have in mind. We reply within 24h with a first assessment, no obligation.",
    "Llámanos o escríbenos": "Call us or write to us",
    "Si estamos en obra, te respondemos en cuanto podemos. Para lo más rápido, WhatsApp.": "If we're on site, we reply as soon as we can. For the fastest reply, WhatsApp.",
    "WhatsApp directo": "Direct WhatsApp",
    "Pide tu presupuesto gratis": "Request your free quote",
    "Solo 1 minuto. Te responderemos en menos de 24h.": "Just 1 minute. We'll reply within 24h.",
    "Nombre": "Name",
    "Teléfono": "Phone",
    "Email": "Email",
    "(opcional)": "(optional)",
    "Servicio de interés": "Service of interest",
    "Selecciona un servicio": "Select a service",
    "Cuéntanos tu proyecto": "Tell us about your project",
    "He leído y acepto la": "I have read and accept the",
    "Política de Privacidad": "Privacy Policy",
    "Te respondemos en <24h · Sin compromiso": "We reply within 24h · No obligation",
    "✓ ¡Gracias! Te responderemos en menos de 24h.": "✓ Thank you! We'll reply within 24h.",
    "Tu nombre": "Your name",
    "Qué quieres reformar, plazos, dudas…": "What you want to renovate, timeframes, questions…",
    "nombre@ejemplo.com": "name@example.com",

    /* --- Footer --- */
    "Reformas integrales, baños, cocinas e impermeabilización en Elche y Santa Pola. Equipo propio y garantía por escrito.": "Full renovations, bathrooms, kitchens and waterproofing in Elche and Santa Pola. Own team and written guarantee.",
    "Reformas integrales": "Full renovations",
    "Reformas de baños": "Bathroom renovations",
    "Reformas de cocinas": "Kitchen renovations",
    "Impermeabilización": "Waterproofing",
    "Elche · Santa Pola (Alicante)": "Elche · Santa Pola (Alicante)",
    "Lunes a viernes · 9:00–19:00": "Monday to Friday · 9:00–19:00",
    "Aviso legal": "Legal notice",
    "Política de privacidad": "Privacy policy",
    "Política de cookies": "Cookie policy",

    /* --- Páginas interiores: cabeceras --- */
    "Reformas": "Renovations",
    ", de la idea a la entrega": ", from idea to handover",
    "Equipo propio para baños, cocinas, suelos, reformas integrales e impermeabilización. Un único interlocutor, plazos por escrito y acabados cuidados al detalle.": "Our own team for bathrooms, kitchens, floors, full renovations and waterproofing. A single point of contact, timeframes in writing and finishes cared for down to the detail.",
    "El acabado,": "The finish,",
    "a la vista": "on full display",
    "Una muestra de reformas terminadas por nuestro equipo en Elche, Santa Pola y provincia de Alicante. Cocinas, baños, suelos y reformas integrales.": "A selection of renovations completed by our team in Elche, Santa Pola and the province of Alicante. Kitchens, bathrooms, floors and full renovations.",
    "Tu reforma, protegida": "Your renovation, protected",
    "por escrito": "in writing",
    "Respondemos por nuestra mano de obra y por los materiales que instalamos. Todo queda recogido por escrito en el presupuesto: plazos, materiales y condiciones.": "We stand behind our workmanship and the materials we install. Everything is set out in writing in the quote: timeframes, materials and conditions.",
    "Una empresa local,": "A local company,",
    "de oficio": "with real craft",
    "Reformamos viviendas en Elche, Santa Pola y provincia de Alicante con equipo propio y trato directo. Cerca de ti, y respondiendo por nuestro trabajo.": "We renovate homes in Elche, Santa Pola and the province of Alicante with our own team and direct contact. Close to you, and standing behind our work.",

    /* --- Proyectos: filtros + leyendas --- */
    "Todos": "All",
    "Cocinas": "Kitchens",
    "Baños": "Bathrooms",
    "Integral": "Full reno",
    "Cocina en L con frente verde · Elche": "L-shaped kitchen with green front · Elche",
    "Cocina con isla de mármol · Elche": "Kitchen with marble island · Elche",
    "Encimera de madera · Santa Pola": "Wooden worktop · Santa Pola",
    "Cocina blanca minimalista · Elche": "Minimalist white kitchen · Elche",
    "Cocina · Reforma integral": "Kitchen · Full renovation",
    "Mueble a medida y espejo LED · Elche": "Custom unit and LED mirror · Elche",
    "Ducha de obra con gresite · Santa Pola": "Tiled walk-in shower · Santa Pola",
    "Azulejo metro y suelo hidráulico · Elche": "Metro tiles and encaustic floor · Elche",
    "Plato de ducha y mampara negra · Elche": "Shower tray and black screen · Elche",
    "Tarima porcelánica en salón · Alicante": "Porcelain wood-effect floor · Alicante",
    "Suelo símil madera · Elche": "Wood-effect floor · Elche",
    "Porcelánico gris símil madera · Santa Pola": "Grey wood-effect porcelain · Santa Pola",
    "Integral con cocina abierta · Santa Pola": "Full reno with open kitchen · Santa Pola",
    "Salón reformado · Elche": "Renovated living room · Elche",

    /* --- Servicios (página): filas destacadas --- */
    "01 · Reforma integral": "01 · Full home renovation",
    "Tu vivienda nueva sin cambiar de casa": "A brand-new home without moving",
    "Reformamos la vivienda completa coordinando todos los gremios con un único interlocutor. Distribución, instalaciones y acabados, planificados de principio a fin.": "We renovate the whole home, coordinating every trade with a single point of contact. Layout, installations and finishes, planned from start to finish.",
    "02 · Reforma de baño": "02 · Bathroom renovation",
    "Cambiamos tu baño entero, en plazos cortos": "We renovate your whole bathroom, fast",
    "Del plato de ducha a la grifería: alicatado, sanitarios, mampara y mobiliario. Un baño nuevo, bien rematado y listo para usar.": "From the shower tray to the taps: tiling, fixtures, screen and furniture. A new bathroom, well finished and ready to use.",
    "03 · Reforma de cocina": "03 · Kitchen renovation",
    "Muebles a medida y acabados resistentes": "Custom units and hard-wearing finishes",
    "Renovamos tu cocina con muebles a medida, encimera, electrodomésticos integrados y todo el alicatado, pensando en el uso diario.": "We renew your kitchen with custom units, worktop, built-in appliances and all the tiling, designed for daily use.",
    "04 · Impermeabilización y humedades": "04 · Waterproofing & damp",
    "La solución duradera, no un parche pintado": "The lasting fix, not a painted-over patch",
    "Localizamos el origen real de la humedad y aplicamos la solución que dura. Terrazas, cubiertas, fachadas y muros con capilaridad.": "We find the real source of the damp and apply the fix that lasts. Terraces, roofs, façades and walls with rising damp.",

    /* --- Garantía (página) --- */
    "Una garantía clara, sin letra pequeña": "A clear guarantee, no small print",
    "Mano de obra": "Workmanship",
    "Respondemos por la ejecución de la obra. Si algo no queda como acordamos, volvemos y lo solucionamos.": "We stand behind how the work is carried out. If something isn't as agreed, we come back and fix it.",
    "Materiales instalados": "Installed materials",
    "Los materiales que colocamos quedan cubiertos por su garantía y por la nuestra de instalación.": "The materials we fit are covered by their own warranty and by our installation guarantee.",
    "Todo por escrito": "Everything in writing",
    "Plazos, partidas, materiales y condiciones quedan reflejados en el presupuesto antes de empezar.": "Timeframes, items, materials and conditions are set out in the quote before we start.",
    "Tranquilidad en cada fase": "Peace of mind at every stage",
    "Antes de empezar": "Before we start",
    "Recibes un presupuesto detallado con materiales, plazos y condiciones de garantía. Sin sorpresas a mitad de obra.": "You receive a detailed quote with materials, timeframes and guarantee conditions. No surprises mid-job.",
    "Durante la obra": "During the work",
    "Te mantenemos informado y consultamos cualquier imprevisto contigo antes de continuar, con su coste por escrito.": "We keep you informed and consult you about any surprise before continuing, with its cost in writing.",
    "Después de la entrega": "After handover",
    "Revisamos la obra juntos. Si aparece algo cubierto por la garantía, lo resolvemos. Aunque pasen años, seguimos ahí.": "We review the work together. If anything covered by the guarantee comes up, we sort it out. Even years later, we're still here.",
    "¿Tienes dudas sobre la garantía de las reformas.": "",

    /* --- Nosotros (página) --- */
    "Más de una década reformando casas en la zona": "Over a decade renovating homes in the area",
    "Reformanu nace del oficio: años de obra, de aprender en cada reforma y de tratar cada vivienda como si fuera la nuestra. Manuel coordina personalmente cada proyecto, de la primera visita a la entrega de llaves.": "Reformanu is built on craft: years on site, learning on every job and treating each home as if it were our own. Manuel personally coordinates every project, from the first visit to handing over the keys.",
    "No somos una gran empresa con comerciales. Somos un equipo propio que hace bien su trabajo, cumple los plazos y responde por lo que entrega. Esa es nuestra mejor carta de presentación.": "We're not a big company with salespeople. We're an in-house team that does its job well, meets deadlines and stands behind what it delivers. That's our best calling card.",
    "Lo que nos define": "What defines us",
    "Trato directo": "Direct contact",
    "Hablas siempre con la misma persona, sin intermediarios ni comerciales de por medio.": "You always speak with the same person, with no middlemen or salespeople in between.",
    "Equipo propio": "Our own team",
    "Los mismos oficiales de principio a fin: mejor control de calidad y de plazos.": "The same tradespeople from start to finish: better control of quality and deadlines.",
    "Trabajo bien hecho": "Work done right",
    "Meticulosos en el detalle. Entregamos limpio, rematado y con garantía por escrito.": "Meticulous in the detail. We hand over clean, finished and with a written guarantee.",
    "Las personas detrás de cada obra": "The people behind every job",
    "Arrastra una foto sobre cada recuadro para poner las caras del equipo.": "Drag a photo onto each box to add the team's faces.",
    "Fundador · Jefe de obra": "Founder · Site manager",
    "Coordina cada reforma de principio a fin y es tu contacto directo durante toda la obra.": "Coordinates every renovation from start to finish and is your direct contact throughout the job.",
    "Equipo de obra": "Site team",
    "Parte del equipo propio que ejecuta la reforma con el mismo cuidado en cada detalle.": "Part of the in-house team that carries out the renovation with the same care in every detail.",
    "¿Hablamos de": "Shall we talk about",
    "tu reforma": "your renovation"
  };

  var STORE_KEY = 'reformanu_lang';
  var current = 'es';
  try { current = localStorage.getItem(STORE_KEY) || 'es'; } catch (e) {}

  function shouldSkip(parent) {
    if (!parent) return true;
    var t = parent.nodeName;
    return t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || t === 'IMAGE-SLOT';
  }

  function collectTextNodes() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (shouldSkip(n.parentNode)) continue;
      if (n.nodeValue && n.nodeValue.trim()) nodes.push(n);
    }
    return nodes;
  }

  function apply(lang) {
    var nodes = collectTextNodes();
    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      var key = raw.trim();
      if (lang === 'en') {
        if (Object.prototype.hasOwnProperty.call(DICT, key) && DICT[key]) {
          if (node.__es == null) node.__es = raw;
          node.nodeValue = raw.replace(key, DICT[key]);
        }
      } else if (node.__es != null) {
        node.nodeValue = node.__es;
      }
    });
    // Placeholders
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      var ph = el.getAttribute('placeholder');
      var key = ph ? ph.trim() : '';
      if (lang === 'en') {
        if (DICT[key]) {
          if (el.__esPh == null) el.__esPh = ph;
          el.setAttribute('placeholder', DICT[key]);
        }
      } else if (el.__esPh != null) {
        el.setAttribute('placeholder', el.__esPh);
      }
    });
    document.documentElement.lang = lang;
    current = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    updateButton();
  }

  var btn;
  function updateButton() {
    if (!btn) return;
    var es = current !== 'en';
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/></svg>' +
      '<span class="lang-code"><span class="' + (es ? 'lang-on' : '') + '">ES</span> / <span class="' + (es ? '' : 'lang-on') + '">EN</span></span>';
    btn.setAttribute('aria-label', es ? 'Switch to English' : 'Cambiar a español');
  }

  function injectButton() {
    var wrap = document.querySelector('.site-header .wrap');
    if (!wrap) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switch';
    var primary = wrap.querySelector('.btn-primary');
    if (primary) wrap.insertBefore(btn, primary);
    else wrap.appendChild(btn);
    updateButton();
    btn.addEventListener('click', function () {
      apply(current === 'en' ? 'es' : 'en');
    });
  }

  function setupHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function update() {
      var h = header.offsetHeight || 76;
      var el = document.elementFromPoint(Math.round(window.innerWidth / 2), h + 6);
      var dark = false;
      while (el && el !== document.body && el !== document.documentElement) {
        if (el.classList && el.classList.contains('on-dark')) { dark = true; break; }
        el = el.parentElement;
      }
      // Detrás OSCURO -> cabecera BLANCA (hdr-light) ; detrás CLARO -> cabecera AZUL (por defecto)
      header.classList.toggle('hdr-light', dark);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    // Recalcular tras cargar fuentes/imágenes que cambian alturas
    setTimeout(update, 300);
  }

  function init() {
    injectButton();
    setupHeader();
    if (current === 'en') apply('en');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
