/* ============================================================
   NANDEZ COFFEE · núcleo: configuración, idioma, datos y utilidades
   Compramos café a fincas de Norte de Santander, cada una con su
   variedad; los lotes excepcionales van a subasta. Más adelante
   entra el café de nuestra propia tierra.
   Textos y fotos: PENDIENTES, los pone el cliente.
   ============================================================ */
const CONFIG = {
  marca: "Nandez Coffee",
  /* El nombre: la empresa es Nandez Coffee (títulos, textos legales, Google y correos).
     "Coffee Gang" es lo que dice el logo debajo de NANDEZ: la comunidad y el merch. */
  gang: "Coffee Gang",
  comunidad: "Nandez Coffee Gang",
  /* Secciones apagadas hasta que estén listas: no salen en el menú, ni en el inicio,
     ni en el sitemap, y su dirección da 404. Para volver a mostrarlas, quitarlas de aquí. */
  ocultas: ["subasta", "diario", "drops", "gang"],
  /* El día que abre la venta normal. Mientras no llegue, los cafés sin
     existencias se reservan en vez de aparecer agotados. */
  lanzamiento: "2026-11-20",
  /* La preventa. Lo que esté en 0 o vacío sencillamente no se anuncia:
     - entregaDesde: el día que se despacha. Si está vacío, se usa `lanzamiento`.
     - cupo: cuántas bolsas se aceptan por café. En 0 no se habla de cupo.
     - precio: precio de preventa. En 0 se cobra el de siempre.
     Para cerrarla, `activa: false`. */
  preventa: { activa: true, entregaDesde: "", cupo: 90, precio: 0 },
  /* EL DROP QUE VIENE. Un lote pequeño que sale un día, a una hora, y se acaba.
     Mientras un dato esté vacío, la página dice "por confirmar": no se inventa ninguno.
     - estado: "expectativa" (anunciado, sin abrir) · "abierto" (se puede comprar) · "agotado"
     - fecha: cuando abre AL PÚBLICO, en hora de Colombia. La gang compra `ventaja` horas antes.
     - cafe: el id del café del lote (S.productos), cuando se sepa cuál es.
     Sin fecha no se publica el dato estructurado del evento ni la cuenta regresiva. */
  drop: {
    n: "001",
    estado: "expectativa",
    fecha: "",            // "2026-11-19T19:00:00-05:00"
    ventaja: 2,           // horas que la gang compra antes que el resto
    bolsas: 0,            // 80
    vendidas: 0,
    gramos: 0,            // 250
    precio: 0,            // 38000
    cafe: "",             // "C-CAS-250" cuando se confirme el lote
    tostion: "",          // "2026-11-16"
  },
  /* La lista para tomar café, la de Nandez. El id es lo que va después de /playlist/
     en el enlace de Spotify. */
  spotify: { playlist: "304MmcqXlTA1ZhuYo81OWR", nombre: "Coffee & chill" },
  /* Grupos de la página de accesorios que se muestran. "preparar" (gotero, molino, tetera…)
     se prendió el 20 de diciembre de 2026, como "próximamente"; para apagarlo, quitarlo. */
  accesoriosVisibles: ["merch", "preparar"],
  /* La tabla de café por kilos para cafeterías (tienda) y su enlace en contacto.
     Apagada por ahora; para mostrarla, true. */
  cafeterias: false,
  /* Los kits de la suscripción. Apagados desde el 20 de diciembre de 2026: no hay equipo
     para entregar. En true vuelven la opción, los precios con kit y su cobro. */
  kits: false,
  /* Redes. Si una queda vacía, su ícono se ve apagado y el pie avisa que viene pronto. */
  redes: {
    instagram: "https://www.instagram.com/nandezcoffee/",
    facebook: "https://www.facebook.com/profile.php?id=61594868961438",
    youtube: "https://www.youtube.com/@N%C3%A1ndezCaf%C3%A9",
  },
  lugar: { es: "Norte de Santander, Colombia", en: "Norte de Santander, Colombia" },
  /* Referencias del mercado. El panel las actualiza solo desde /api/mercado (FNC y Banco de la República);
     estos valores son el punto de partida si no hay conexión. */
  fnc: { precioCarga: 2105000, factorBase: 94, fecha: "2026-09-25" },
  mercado: { ny: 278.6, trm: 3306.86 },
  storageKey: "nandez-v12",
  whatsapp: "573008923390",     // con indicativo, sin + ni espacios · si se vacía, pedidos y avisos salen por correo
  correo: "thegang@nandezcoffee.com",
  /* Formulario externo (Formspree, Getform…): si hay URL, pedidos, suscriptores y postores
     llegan ahí además de abrir WhatsApp o el correo. Sin base de datos, es lo que evita
     que un registro se quede solo en el navegador del cliente. */
  formulario: "",               // https://formspree.io/f/xxxxxxx
  /* La hoja de contactos de Nandez (Google Apps Script, gratis): la dirección que termina en /exec.
     Con ella, comunidad, listas de espera, suscripción, cotizaciones y pedidos se guardan solos
     y se ven en la pestaña Correos del panel. Puesta en marcha: docs/12_correos_y_remarketing.md */
  registro: "https://script.google.com/macros/s/AKfycbxfJa4ulz1ClLRG2cMHle2rt25wGaUYfIDQ4Ej4AqtMcG6jZiwS6s9TGGBnsBbBHsvuDg/exec",
  /* Suscripción: cuándo se tuesta y despacha cada mes. POR CONFIRMAR con el tostador. */
  suscripcion: { despacho: { es: "la primera semana de cada mes", en: "the first week of every month" } },
  /* Subasta: para compradores y coleccionistas del exterior, en dólares por kilo de café verde.
     Referencia: USD 38/kg ≈ $120.000/kg a TRM 3.128. Cierre en hora de Colombia. */
  subasta: { cierre: "2026-10-05T19:00:00-05:00", salida: 38, incremento: 1, reserva: 45 },
  /* Envíos. Referencia del mercado: las tiendas de café en Colombia cobran
     entre $9.000 y $12.000 y regalan el envío desde $150.000.
     Ver docs/08_envios.md antes de cambiar estos números. */
  envio: { costo: 12000, gratisDesde: 120000, dias: { es: "2 a 5 días hábiles", en: "2 to 5 business days" },
           transportadora: "Interrapidísimo", contraentrega: false },
  /* Pagos. Mientras no haya links, el pedido sale por WhatsApp o correo.
     Ver docs/06_pagos_y_suscripciones.md */
  /* Medición. Vacío = no se carga nada y no se pregunta nada. El del píxel
     sale de Meta Business (15 o 16 dígitos) y el de Google Analytics de GA4
     (G-XXXXXXXXXX). Ver prototipo/js/medir.js.
     propia: la bitácora de Nandez en la Hoja de Google (visitas, cafés vistos,
     carritos), que se ve en el panel, pestaña Actividad. Solo anota a quien
     acepta las cookies, y se prende sola cuando el script de la hoja ya la
     recibe; con false no se anota nada.
     metaDominio: la cadena que Meta da en Seguridad de la marca → Dominios para
     verificar nandezcoffee.com. Puesta aquí, sale en el <head> de las 30 páginas;
     vacía, no sale nada. Se puede verificar por ahí o por el registro TXT del DNS:
     con una de las dos basta. Ya NO hace falta para los eventos: Meta quitó ese
     requisito. Sirve para controlar quién edita los anuncios que apuntan al
     dominio y para vender en Facebook e Instagram. Ver docs/16_pixel_meta.md. */
  medicion: { metaPixel: "1805850087187226", ga4: "", propia: true, metaDominio: "" },
  pagos: {
    /* La pasarela que cobra DENTRO de la página. Se prende sola apenas haya llave
       pública (pub_test_… para probar, pub_prod_… para vender). Los secretos NO van
       aquí: van en Vercel. Pasos completos en docs/13_activar_pagos.md. */
    pasarela: "wompi",   // "wompi" (desde el 20 de diciembre de 2026) o "mercadopago" (la de antes, de respaldo)
    /* Sin llave pública no hay pago en línea: el pedido llega a la hoja y se paga por
       transferencia o Nequi. La llave y los dos secretos de Vercel deben ser del mismo
       ambiente (todos de pruebas o todos de producción), o el servidor rechaza el cobro. */
    wompi: { llavePublica: "pub_prod_SvC46Pap1IwDRn194MtovsYqGxGRRZmT", widget: "https://checkout.wompi.co/widget.js" },
    /* Con pasarela: "mercadopago" el cobro lo crea api/checkout.js con el total del servidor
       (necesita MP_ACCESS_TOKEN y NANDEZ_CLAVE en Vercel). Este era el link personal
       (link.mercadopago.com.co/nandezcoffee): vacío, Mercado Pago no se ofrece en el carrito. */
    mercadoPago: "",
    /* La tarjeta DENTRO de la página (Checkout Bricks de Mercado Pago): los campos los
       pone Mercado Pago y la tarjeta nunca pasa por nuestros servidores. Se prende sola
       con la llave pública (APP_USR-… para vender, TEST-… para probar); el cobro lo hace
       api/tarjeta.js con MP_ACCESS_TOKEN. PSE y Nequi siguen por Mercado Pago. */
    mp: { llavePublica: "", sdk: "https://sdk.mercadopago.com/js/v2" },
    porProducto: {},            // { "C-GEI-250": "https://mpago.la/xxxx" }
    suscripcion: {},            // { descubrir: "https://mpago.la/xxxx" }
    /* Cómo se paga mientras no haya pago en línea. POR CONFIRMAR con la cuenta real. */
    manual: { es: "transferencia bancaria o Nequi", en: "bank transfer or Nequi" },
    /* Lo que se queda la pasarela de cada cobro: su porcentaje y el IVA de esa
       comisión. No es un costo del café, pero sale del mismo precio. Wompi cobra
       2,65 % + $700: en un pedido típico de $52.000 eso es el 4 %. */
    comision: { pct: 4, iva: 19 },
  },
  /* IVA del café tostado: tarifa del 5 % (E.T. art. 468-1); el café verde sin tostar
     está excluido. El precio que se muestra YA lo incluye, como el precio al
     consumidor. En 0 no se cobra ni se muestra: así queda si Nandez no es
     responsable de IVA. CONFIRMAR con el contador antes de facturar. */
  iva: 5,
};

/* Los 32 departamentos y Bogotá: la transportadora los pide para la guía, y
   "Chinácota" o "San Vicente" existen en más de un departamento. */
const DEPARTAMENTOS = ["Amazonas", "Antioquia", "Arauca", "Atlántico", "Bogotá D.C.", "Bolívar", "Boyacá", "Caldas", "Caquetá",
  "Casanare", "Cauca", "Cesar", "Chocó", "Córdoba", "Cundinamarca", "Guainía", "Guaviare", "Huila", "La Guajira", "Magdalena",
  "Meta", "Nariño", "Norte de Santander", "Putumayo", "Quindío", "Risaralda", "San Andrés y Providencia", "Santander",
  "Sucre", "Tolima", "Valle del Cauca", "Vaupés", "Vichada"];

/* Ciudades que, al escribirlas, llenan solas el departamento: las capitales, las más
   grandes y los 40 municipios de Norte de Santander. Un nombre que existe en dos
   departamentos va dos veces, y ese no se llena solo: mejor preguntar que mandar el
   café a Toledo de Antioquia. La que no esté aquí se escribe y se escoge a mano. */
const CIUDADES = [
  ["Leticia", "Amazonas"], ["Medellín", "Antioquia"], ["Arauca", "Arauca"], ["Barranquilla", "Atlántico"], ["Bogotá", "Bogotá D.C."],
  ["Cartagena", "Bolívar"], ["Tunja", "Boyacá"], ["Manizales", "Caldas"], ["Florencia", "Caquetá"], ["Florencia", "Cauca"],
  ["Yopal", "Casanare"], ["Popayán", "Cauca"], ["Valledupar", "Cesar"], ["Quibdó", "Chocó"], ["Montería", "Córdoba"],
  ["Inírida", "Guainía"], ["San José del Guaviare", "Guaviare"], ["Neiva", "Huila"], ["Riohacha", "La Guajira"],
  ["Santa Marta", "Magdalena"], ["Villavicencio", "Meta"], ["Pasto", "Nariño"], ["Mocoa", "Putumayo"],
  ["Armenia", "Quindío"], ["Armenia", "Antioquia"], ["Pereira", "Risaralda"], ["San Andrés", "San Andrés y Providencia"],
  ["Bucaramanga", "Santander"], ["Sincelejo", "Sucre"], ["Ibagué", "Tolima"], ["Cali", "Valle del Cauca"], ["Mitú", "Vaupés"],
  ["Puerto Carreño", "Vichada"],
  ["Soacha", "Cundinamarca"], ["Zipaquirá", "Cundinamarca"], ["Chía", "Cundinamarca"], ["Facatativá", "Cundinamarca"],
  ["Fusagasugá", "Cundinamarca"], ["Girardot", "Cundinamarca"], ["Mosquera", "Cundinamarca"], ["Madrid", "Cundinamarca"],
  ["Funza", "Cundinamarca"], ["Cajicá", "Cundinamarca"],
  ["Bello", "Antioquia"], ["Itagüí", "Antioquia"], ["Envigado", "Antioquia"], ["Sabaneta", "Antioquia"], ["Apartadó", "Antioquia"],
  ["Rionegro", "Antioquia"], ["Rionegro", "Santander"], ["Copacabana", "Antioquia"], ["La Estrella", "Antioquia"], ["Marinilla", "Antioquia"],
  ["Soledad", "Atlántico"], ["Malambo", "Atlántico"], ["Puerto Colombia", "Atlántico"], ["Magangué", "Bolívar"], ["Turbaco", "Bolívar"],
  ["Duitama", "Boyacá"], ["Sogamoso", "Boyacá"], ["Chiquinquirá", "Boyacá"], ["Paipa", "Boyacá"],
  ["Floridablanca", "Santander"], ["Girón", "Santander"], ["Piedecuesta", "Santander"], ["Barrancabermeja", "Santander"], ["San Gil", "Santander"],
  ["Palmira", "Valle del Cauca"], ["Buenaventura", "Valle del Cauca"], ["Tuluá", "Valle del Cauca"], ["Cartago", "Valle del Cauca"],
  ["Buga", "Valle del Cauca"], ["Jamundí", "Valle del Cauca"], ["Yumbo", "Valle del Cauca"],
  ["Dosquebradas", "Risaralda"], ["Santa Rosa de Cabal", "Risaralda"], ["Calarcá", "Quindío"], ["Chinchiná", "Caldas"], ["La Dorada", "Caldas"],
  ["Espinal", "Tolima"], ["Melgar", "Tolima"], ["Pitalito", "Huila"], ["Garzón", "Huila"], ["Ipiales", "Nariño"], ["Tumaco", "Nariño"],
  ["Aguachica", "Cesar"], ["Lorica", "Córdoba"], ["Sahagún", "Córdoba"], ["Cereté", "Córdoba"], ["Ciénaga", "Magdalena"],
  ["Maicao", "La Guajira"], ["Acacías", "Meta"], ["Aguazul", "Casanare"], ["Corozal", "Sucre"], ["Santander de Quilichao", "Cauca"],
  ["Puerto Asís", "Putumayo"], ["Saravena", "Arauca"],
  ...["Cúcuta", "Ábrego", "Arboledas", "Bochalema", "Bucarasica", "Cácota", "Cáchira", "Chinácota", "Chitagá", "Convención",
    "Cucutilla", "Durania", "El Carmen", "El Tarra", "El Zulia", "Gramalote", "Hacarí", "Herrán", "La Esperanza", "La Playa",
    "Labateca", "Los Patios", "Lourdes", "Mutiscua", "Ocaña", "Pamplona", "Pamplonita", "Puerto Santander", "Ragonvalia",
    "Salazar", "San Calixto", "San Cayetano", "Santiago", "Sardinata", "Silos", "Teorama", "Tibú", "Toledo", "Villa Caro",
    "Villa del Rosario"].map((c) => [c, "Norte de Santander"]),
  ["Puerto Santander", "Amazonas"], ["San Cayetano", "Cundinamarca"], ["Santiago", "Putumayo"], ["Toledo", "Antioquia"],
];
/* El departamento de una ciudad, solo si el nombre no se repite en otro departamento */
const sinTildes = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
function deptoDe(ciudad) {
  const n = sinTildes(ciudad), d = [...new Set(CIUDADES.filter(([c]) => sinTildes(c) === n).map(([, x]) => x))];
  return d.length === 1 ? d[0] : "";
}

const COSTOS = { transporte: 300, trilla: 500, tueste: 5000, empaque: 1300, indirectos: 8,
  mermaTueste: 17, cerezaAPergamino: 5, margenObjetivo: 35, primaSugerida: 15 };

const LV = {
  DECLARADO:   { label: { es: "Declarado", en: "Stated" },     c: "var(--ink-3)", k: 1, desc: { es: "Lo dice el productor.", en: "Stated by the producer." } },
  DOCUMENTADO: { label: { es: "Documentado", en: "Documented" }, c: "var(--doc)",  k: 2, desc: { es: "Hay un documento que lo respalda.", en: "Backed by a document." } },
  VERIFICADO:  { label: { es: "Verificado", en: "Verified" },   c: "var(--leaf)", k: 3, desc: { es: "Lo comprobamos nosotros o un tercero.", en: "Checked by us or a third party." } },
  CERTIFICADO: { label: { es: "Certificado", en: "Certified" }, c: "var(--gold)", k: 4, desc: { es: "Lo avala una entidad competente.", en: "Backed by a certifying body." } },
};
/* Solo las cuatro tintas de la línea gráfica */
const PROC_COLOR = { Lavado: "#2E4732", Natural: "#C05A3E", Honey: "#C05A3E", "Anaeróbico": "#4A2E1B", "Por confirmar": "#6B645C" };
const A = (v, nivel, fuente, fecha, extra = {}) => ({ v, nivel, fuente, fecha, ...extra });

/* ---------- idioma ---------- */
const T = {
  nav_inicio: { es: "Inicio", en: "Home" }, nav_cafes: { es: "Cafés", en: "Coffees" },
  nav_subasta: { es: "Subasta", en: "Auction" }, nav_suscripcion: { es: "Suscripción", en: "Subscription" },
  nav_diario: { es: "Diario", en: "Journal" }, nav_contacto: { es: "Contacto", en: "Contact" },
  nav_pedido: { es: "Pedido", en: "Order" }, nav_mas: { es: "Más", en: "More" },
  nav_tienda: { es: "Tienda", en: "Shop" }, nav_cafes_esp: { es: "Cafés de especialidad", en: "Specialty coffee" },
  nav_accesorios: { es: "Accesorios y merch", en: "Gear and merch" },
  nav_drops: { es: "Drops", en: "Drops" }, nav_gang: { es: CONFIG.comunidad, en: CONFIG.comunidad },
  drop_entrar: { es: `Entrar a ${CONFIG.comunidad}`, en: `Join ${CONFIG.comunidad}` },
  drop_asegurar: { es: "Asegurar la mía", en: "Get mine" },
  comprar: { es: "Comprar", en: "Buy" }, agregar: { es: "Agregar al pedido", en: "Add to order" },
  ver_cafe: { es: "Ver el café", en: "View coffee" }, agotado: { es: "Agotado", en: "Sold out" },
  en_preventa: { es: "En preventa", en: "Pre-order" }, reservar: { es: "Reservar la mía", en: "Reserve mine" },
  reserva_corta: { es: "Reservar", en: "Pre-order" },
  pedido: { es: "Tu pedido", en: "Your order" }, total: { es: "Total", en: "Total" },
  pagar_mp: { es: "Pagar con Mercado Pago", en: "Pay with Mercado Pago" },
  pagar_ahora: { es: "Pagar ahora", en: "Pay now" },
  pago_envio: { es: "Método de envío", en: "Shipping method" },
  pago_titulo: { es: "Pago", en: "Payment" },
  pago_seguro: { es: "Todas las transacciones son seguras y están encriptadas.",
                 en: "All transactions are secure and encrypted." },
  pedir_wa: { es: "Pedir por WhatsApp", en: "Order on WhatsApp" },
  seguir: { es: "Seguir viendo", en: "Keep browsing" },
  disponibles: { es: "disponibles", en: "available" }, por_kg: { es: "por kg", en: "per kg" },
  ficha: { es: "La ficha", en: "The data" }, receta: { es: "Cómo prepararlo", en: "How to brew it" },
  pendiente: { es: "Contenido por confirmar", en: "Content to be confirmed" },
  leer: { es: "Leer", en: "Read" }, volver: { es: "Volver", en: "Back" },
  en_vivo: { es: "en vivo", en: "live" }, cerrada: { es: "cerrada", en: "closed" },
  suscribirme: { es: "Suscribirme", en: "Subscribe" }, mes: { es: "al mes", en: "per month" },
  proximamente: { es: "Próximamente", en: "Coming soon" }, avisame: { es: "Avísame", en: "Notify me" },
  por_confirmar: { es: "Por confirmar", en: "To be confirmed" }, en_grano: { es: "En grano", en: "Whole bean" },
};
const t = (k) => (T[k] ? T[k][UI.lang] || T[k].es : k);
const tx = (o) => (o && typeof o === "object" && !Array.isArray(o) ? (o[UI.lang] ?? o.es) : o);
const lvl = (nivel) => tx(LV[nivel].label);

/* Datos que se guardan en español (fichas, fincas, procesos) y su versión en inglés */
const ES_EN = {
  "Productor por confirmar": "Grower to be confirmed", "Finca por confirmar": "Farm to be confirmed",
  "Nuestra finca": "Our farm", "Familia Nandez": "The Nandez family",
  "Bourbon rosado": "Pink Bourbon", Castillo: "Castillo", Geisha: "Geisha", "Por confirmar": "To be confirmed",
  "Finca El Paraíso": "El Paraíso farm",
  Lavado: "Washed", Natural: "Natural", Honey: "Honey", "Anaeróbico": "Anaerobic",
  Productor: "Grower", "GPS en visita de campo": "GPS on a farm visit", "Bitácora con fotos": "Photo log",
  "Q-grader independiente": "Independent Q-grader", "Catación SCA": "SCA cupping", "Promedio de las dos catas": "Average of both cuppings", "Mitad y mitad": "Half and half", "Castillo y Cenicafé 1": "Castillo and Cenicafé 1", "Informe de trilla": "Milling report", "Catación propia": "Our own cupping",
  "Fermentación 36 h · Marquesina 18 días": "36 h fermentation · 18 days in a drying tent",
  "Fermentación 18 h": "18 h fermentation",
  "Anaeróbico 96 h · Camas africanas 28 días": "96 h anaerobic · 28 days on raised beds",
  "Jazmín": "Jasmine", Mango: "Mango", "Vino blanco": "White wine", Bergamota: "Bergamot",
};
const tr = (s) => (UI.lang === "en" && ES_EN[s] ? ES_EN[s] : s);
/* Acepta un número (1870) o un rango ya escrito ("1.300 – 1.870"), porque el
   blend viene de dos fincas a alturas distintas. */
const msnm = (n) => (typeof n === "number" ? fmtNum(n) : String(n)) + (UI.lang === "en" ? " m a.s.l." : " msnm");

function seed() {
  return {
    v: 12, seq: 400,

    /* ---------- FINCAS ALIADAS ---------- */
    fincas: [
      { id: "F-01", productor: "Domingo Torres", finca: "Finca por confirmar", municipio: "Toledo", altitud: 1950,
        variedad: "Geisha", exclusiva: true, premios: { es: "Ganador de concursos de calidad (por confirmar)", en: "Quality competition winner (to be confirmed)" },
        historia: { es: "PENDIENTE: la historia de don Domingo, cuántos años lleva con el Geisha y qué premios ha ganado.",
                    en: "PENDING: Domingo's story, how long he has grown Geisha and which awards he has won." }, pendiente: true },
      { id: "F-02", productor: "Bernardo Becerra", finca: "Finca El Paraíso", vereda: "Palocolorado", municipio: "Chinácota", altitud: 1300,
        variedad: "Cenicafé 1", exclusiva: false,
        historia: { es: "PENDIENTE: quién cultiva El Paraíso y por qué su café sabe distinto.", en: "PENDING: who grows El Paraíso and why its coffee tastes different." }, pendiente: true },
      { id: "F-03", productor: "Domingo Torres", finca: "Finca El Roble", municipio: "Ragonvalia", altitud: 1870,
        variedad: "Castillo", exclusiva: false,
        historia: { es: "PENDIENTE: historia de la finca.", en: "PENDING: farm story." }, pendiente: true },
      { id: "F-00", productor: "Familia Nandez", finca: "Nuestra finca", municipio: "Chinácota", altitud: 1750,
        variedad: "Geisha", exclusiva: true, propia: true, proxima: 2027,
        historia: { es: "5.000 plantas de Geisha sembradas por la familia. La primera cosecha con nuestro nombre sale en 2027.",
                    en: "5,000 Geisha plants planted by the family. Our first harvest under our own name arrives in 2027." } },
    ],

    /* ---------- CAFÉS A LA VENTA ---------- */
    productos: [
      { id: "P-CAS", fincaId: "F-03", loteId: "C-003",
        nombre: { es: "Castillo", en: "Castillo" }, sub: { es: "Lavado · cosecha 2026", en: "Washed · 2026 harvest" },
        variedad: "Castillo", proceso: "Lavado", tueste: { es: "Medio", en: "Medium" }, cosecha: "2026",
        /* Se vende en grano, pero lo molemos si lo piden: la molienda es la de su
           receta. El blend no lleva `muele` porque ya viene molido de fábrica. */
        muele: true,
        color: "#C9381A",
        sale: { es: "En grano", en: "Whole bean" }, saleNota: { es: "Lo mandamos entero para que lo muelas el día que lo preparas: así guarda el aroma.", en: "We ship it whole so you grind it the day you brew it, which keeps the aroma." },
        altitud: 1870, puntaje: 87, nivel: "DOCUMENTADO", fuente: "Catación SCA", fecha: "2026-11-03",
        notas: { es: ["Durazno", "Almendra", "Panela", "Manzanilla"], en: ["Peach", "Almond", "Brown sugar", "Chamomile"] },
        /* Cómo sabe, a qué se parece y cuándo tomarlo, en palabras de todos los días:
           el puntaje y los términos de catación están al lado, en su propio bloque.
           Lo del origen va con nombre y apellido, que es la prueba de la marca. */
        descripcion: {
          es: ["Dulce y suave, sin amargo. Sabe a durazno y a panela, con un fondo de almendra. Es el de todos los días: el primer café de la mañana, con pan o solo.",
               "Viene de la finca El Roble, en Ragonvalia, sembrado a 1.870 metros. Lo cultiva Domingo Torres, y nosotros lo tostamos."],
          en: ["Sweet and smooth, with no bitter edge. It tastes of peach and brown sugar, with almond underneath. This is the everyday one: the first coffee of the morning, with bread or on its own.",
               "It comes from El Roble farm in Ragonvalia, grown at 1,870 metres. Domingo Torres grows it and we roast it ourselves."] },
        /* La taza, copiada del formato combinado SCA (v2, 2024) de la catación. Cada
           atributo va de 1 a 9; el total no es la suma, lo calcula la fórmula de la SCA. */
        taza: { fecha: "2026-11-03",
          fragancia: 7, aroma: 6, sabor: 7, residual: 6, acidez: 7, dulzor: 6, boca: 6, global: 7,
          datos: [[{ es: "Boca", en: "Mouthfeel" }, { es: "Suave", en: "Smooth" }],
                  [{ es: "Gustos", en: "Main tastes" }, { es: "Ácido y dulce", en: "Acidic and sweet" }]] },
        ficha: {
          variedad: A("Castillo", "DECLARADO", "Productor", "2026-09-12"),
          altitud: A(1870, "DECLARADO", "Productor", "2026-11-03"),
          proceso: A("Lavado", "DECLARADO", "Productor", "2026-09-12"),
          tostion: A("2026-11-02", "DECLARADO", "Nandez Coffee", "2026-11-07"),
          puntaje: A(87, "DOCUMENTADO", "Catación SCA", "2026-11-03", { vig: 6 }),
          factor: A(94, "DOCUMENTADO", "Informe de trilla", "2026-09-13"),
        },
        pago: { pagadoKg: 17000, referenciaKg: 16040, fecha: "2026-09-12" },
        receta: { metodo: "Prensa francesa", dosis: "30 g", agua: "500 ml", temp: "94 °C", tiempo: "4:00", molienda: { es: "Gruesa", en: "Coarse" } },
        /* Por ahora solo la bolsa de 250 g. El kilo se cotiza según la cantidad,
           y eso vive en el plan Barista de la suscripción. */
        variantes: [
          { g: 250, precio: 40000, label: { es: "Bolsa", en: "Bag" }, nota: { es: "unas 16 tazas", en: "about 16 cups" }, stock: 100, principal: true },
        ],
        /* stock: el inventario de arranque (20 de diciembre de 2026: 100 Castillo, 100 Cenicafé 1
           y 80 Blend). Con el primer pedido de cada café la hoja Stock toma la cuenta, y desde ahí
           se corrige en el panel, pestaña Stock: cambiarlo aquí ya no mueve nada. */
        presentacion: 250, precio: 40000, stock: 100 },

      /* Castillo y El Paraíso van EN GRANO, cada uno de su finca. El tercero es un blend de
         los dos, MOLIDO en molienda fina. Los tres llevan tostión media. El Paraíso y el blend
         están por confirmar (precio, altura, proceso y ficha): mientras tanto se muestran como
         "próximamente" y recogen correos. `color` es la tinta de cada café en la página. */
      { id: "P-PAR", fincaId: "F-02", loteId: null, color: "#2C4FA3",
        nombre: { es: "Cenicafé 1", en: "Cenicafé 1" }, sub: { es: "Finca El Paraíso · Palocolorado, Chinácota", en: "El Paraíso farm · Palocolorado, Chinácota" },
        variedad: "Cenicafé 1", proceso: "Lavado", tueste: { es: "Medio", en: "Medium" }, cosecha: "2026", muele: true,
        sale: { es: "En grano", en: "Whole bean" }, saleNota: { es: "Lo mandamos entero para que no pierda aroma.", en: "We ship it whole so it keeps its aroma." },
        altitud: 1300, puntaje: 87, nivel: "DOCUMENTADO", fuente: "Catación SCA", fecha: "2026-11-03",
        notas: { es: ["Durazno", "Avellana", "Chocolate"], en: ["Peach", "Hazelnut", "Chocolate"] },
        descripcion: {
          es: ["El más dulce de los tres. Sabe a durazno, a avellana y a chocolate, y deja la boca suave. Cae bien en la tarde, o acompañando un postre.",
               "Viene de la finca El Paraíso, en la vereda Palocolorado de Chinácota, a 1.300 metros. Lo cultiva Bernardo Becerra."],
          en: ["The sweetest of the three. It tastes of peach, hazelnut and chocolate, and leaves the mouth smooth. Good for the afternoon, or alongside a dessert.",
               "It comes from El Paraíso farm, in the Palocolorado district of Chinácota, at 1,300 metres. Bernardo Becerra grows it."] },
        taza: { fecha: "2026-11-03",
          fragancia: 7, aroma: 7, sabor: 6, residual: 6, acidez: 7, dulzor: 7, boca: 6, global: 6,
          datos: [[{ es: "Acidez", en: "Acidity" }, { es: "Cítrica", en: "Citric" }],
                  [{ es: "Dulzor", en: "Sweetness" }, { es: "Panela", en: "Brown sugar" }],
                  [{ es: "Boca", en: "Mouthfeel" }, { es: "Suave", en: "Smooth" }],
                  [{ es: "Gustos", en: "Main tastes" }, { es: "Ácido y dulce", en: "Acidic and sweet" }]] },
        ficha: {
          variedad: A("Cenicafé 1", "DECLARADO", "Productor", "2026-10-28"),
          altitud: A(1300, "DECLARADO", "Productor", "2026-11-03"),
          proceso: A("Lavado", "DECLARADO", "Productor", "2026-11-07"),
          tostion: A("2026-11-02", "DECLARADO", "Nandez Coffee", "2026-11-07"),
          puntaje: A(87, "DOCUMENTADO", "Catación SCA", "2026-11-03", { vig: 6 }),
          factor: A("—", "DECLARADO", "Productor", "2026-10-28"),
        },
        pago: null,
        receta: { metodo: "V60", dosis: "15 g", agua: "250 ml", temp: "93 °C", tiempo: "2:45", molienda: { es: "Media fina", en: "Medium fine" } },
        variantes: [
          { g: 250, precio: 40000, label: { es: "Bolsa", en: "Bag" }, nota: { es: "unas 16 tazas", en: "about 16 cups" }, stock: 100, principal: true },
        ],
        presentacion: 250, precio: 40000, stock: 100 },

      /* El blend no tiene una finca sino dos: `mezcla` dice cuáles (fincaDe las junta). */
      { id: "P-BLE", fincaId: null, mezcla: ["F-03", "F-02"], loteId: null, color: "#9A6610",
        nombre: { es: "Blend", en: "Blend" }, sub: { es: "Castillo y Cenicafé 1 · molido", en: "Castillo and Cenicafé 1 · ground" },
        variedad: "Castillo y Cenicafé 1", proceso: "Lavado", tueste: { es: "Medio", en: "Medium" }, cosecha: "2026",
        sale: { es: "Molido", en: "Ground" }, saleNota: { es: "Molienda fina: lista para el gotero o la cafetera de goteo.", en: "Fine grind: ready for a pour-over cone or a drip machine." },
        altitud: null, puntaje: 87, nivel: "DECLARADO", fuente: "Promedio de las dos catas", fecha: "2026-11-03",
        notas: { es: ["Durazno", "Almendra", "Avellana", "Panela", "Chocolate", "Manzanilla"], en: ["Peach", "Almond", "Hazelnut", "Brown sugar", "Chocolate", "Chamomile"] },
        descripcion: {
          es: ["Los dos cafés mezclados: dulce, suave y parejo. Sabe a durazno, avellana y chocolate, con la panela del Castillo detrás. Viene molido, listo para la cafetera o el gotero, así que no necesitas molino.",
               "Mitad y mitad: la finca El Roble, en Ragonvalia, y la finca El Paraíso, en Chinácota. Es el fácil de regalar: le sirve a cualquiera."],
          en: ["The two coffees mixed: sweet, smooth and even. Peach, hazelnut and chocolate, with the Castillo's brown sugar behind. It comes ground, ready for a drip machine or a pour-over cone, so you need no grinder.",
               "Half and half: El Roble farm, in Ragonvalia, and El Paraíso farm, in Chinácota. It is the easy one to give away: it suits anybody."] },
        /* El blend no tiene formato propio: su taza sale de las catas de sus dos
           cafés (`de`), en la proporción de la mezcla (`pesos`, mitad y mitad). */
        taza: { de: ["P-CAS", "P-PAR"], pesos: [50, 50], fecha: "2026-11-03",
          datos: [[{ es: "Boca", en: "Mouthfeel" }, { es: "Suave", en: "Smooth" }],
                  [{ es: "Gustos", en: "Main tastes" }, { es: "Ácido y dulce", en: "Acidic and sweet" }]] },
        ficha: {
          variedad: A("Castillo y Cenicafé 1", "DECLARADO", "Nandez Coffee", "2026-10-28", { detalle: "Mitad y mitad" }),
          /* el blend viene de las dos fincas: 1.300 de El Paraíso y 1.870 de El Roble */
          altitud: A("1.300 – 1.870", "DECLARADO", "Productor", "2026-11-03"),
          proceso: A("Lavado", "DECLARADO", "Productor", "2026-11-07"),
          tostion: A("2026-11-02", "DECLARADO", "Nandez Coffee", "2026-11-07"),
          puntaje: A(87, "DECLARADO", "Promedio de las dos catas", "2026-11-03", { vig: 6 }),
          factor: A("—", "DECLARADO", "Productor", "2026-10-28"),
        },
        pago: null,
        receta: { metodo: "V60", dosis: "15 g", agua: "250 ml", temp: "93 °C", tiempo: "3:00", molienda: { es: "Fina", en: "Fine" } },
        variantes: [
          { g: 250, precio: 40000, label: { es: "Bolsa", en: "Bag" }, nota: { es: "unas 16 tazas", en: "about 16 cups" }, stock: 80, principal: true },
        ],
        presentacion: 250, precio: 40000, stock: 80 },
    ],

    /* ---------- SUSCRIPCIÓN ---------- */

    /* ---------- DIARIO (blog) — PENDIENTE de contenido real ---------- */
    entradas: [
      { id: "B-01", fecha: "2026-09-20", tag: { es: "Origen", en: "Origin" },
        titulo: { es: "Por qué el factor de rendimiento decide el precio de tu café", en: "Why yield factor decides what your coffee costs" },
        resumen: { es: "PENDIENTE. Explicar en palabras simples qué es el factor, cómo se mide y por qué dos bultos iguales valen distinto.", en: "PENDING. Explain in plain words what the yield factor is and why two identical sacks are worth different amounts." },
        cuerpo: { es: "PENDIENTE: texto de la entrada.", en: "PENDING: post body." } },
      { id: "B-02", fecha: "2026-09-10", tag: { es: "Finca", en: "Farm" },
        titulo: { es: "Un día en la finca de don Domingo", en: "A day at Domingo's farm" },
        resumen: { es: "PENDIENTE. La visita, el beneficio, el secado y por qué su Geisha gana concursos.", en: "PENDING. The visit, the processing, the drying and why his Geisha wins competitions." },
        cuerpo: { es: "PENDIENTE: texto de la entrada.", en: "PENDING: post body." } },
      { id: "B-03", fecha: "2026-08-28", tag: { es: "Taza", en: "Cup" },
        titulo: { es: "Cómo preparar en casa un café que costó una cosecha", en: "How to brew, at home, a coffee that took a whole harvest" },
        resumen: { es: "PENDIENTE. Receta base, errores comunes y cómo ajustar la molienda.", en: "PENDING. Base recipe, common mistakes and how to adjust the grind." },
        cuerpo: { es: "PENDIENTE: texto de la entrada.", en: "PENDING: post body." } },
    ],

    /* ---------- INTERNO ---------- */
    compras: [
      { id: "C-001", productor: "Lote Chinácota", finca: "Lote Chinácota", municipio: "Chinácota", fecha: "2026-06-25",
        estadoCafe: "Pergamino seco", kg: 60, factor: 91, humedad: 11, precioKg: 26000, sca: 87.5, destino: "Tostado", estado: "EMPACADO",
        kgVerde: 46.2, kgTostado: 38.3, bolsas: 153, bolsasVendidas: 79, precioVenta: 68000, ingresos: 5372000,
        costos: { compra: 1560000, trilla: 30000, tueste: 231000, empaque: 199000 } },
      { id: "C-002", productor: "Domingo Torres", finca: "Finca por confirmar", municipio: "Toledo", fecha: "2026-09-02",
        estadoCafe: "Pergamino seco", kg: 45, factor: 89, humedad: 11, precioKg: 34000, sca: 88.5, destino: "Subasta", estado: "TRILLADO",
        kgVerde: 35.4, costos: { compra: 1530000, trilla: 22500 } },
      { id: "C-003", productor: "Lote Ragonvalia", finca: "Lote Ragonvalia", municipio: "Ragonvalia", fecha: "2026-09-12",
        estadoCafe: "Pergamino seco", kg: 180, factor: 94, humedad: 11.5, precioKg: 17000, sca: 87, destino: "Tostado", estado: "EMPACADO",
        kgVerde: 134, kgTostado: 111.2, bolsas: 444, bolsasVendidas: 354, precioVenta: 38000, ingresos: 13452000,
        costos: { compra: 3060000, trilla: 90000, tueste: 670000, empaque: 577000 } },
    ],
    clientes: [
      { id: "CL-001", nombre: "Café Ejemplo Centro", tipo: "Cafetería", ciudad: "Cúcuta", tel: "300 111 1111" },
      { id: "CL-002", nombre: "Tostaduría Ejemplo", tipo: "Tostador", ciudad: "Bucaramanga", tel: "300 222 2222" },
      { id: "CL-003", nombre: "Tienda Ejemplo Pamplona", tipo: "Tienda", ciudad: "Pamplona", tel: "300 333 3333" },
    ],
    pedidos: [
      { id: "PD-101", clienteId: "CL-001", nombre: "Café Ejemplo Centro", ciudad: "Cúcuta", fecha: "2026-09-08", canal: "tienda",
        items: [{ id: "P-CAS", nombre: "Castillo 250 g", n: 12, precio: 38000 }], total: 456000 },
      { id: "PD-102", clienteId: "CL-001", nombre: "Café Ejemplo Centro", ciudad: "Cúcuta", fecha: "2026-08-11", canal: "tienda",
        items: [{ id: "P-CAS", nombre: "Castillo 250 g", n: 20, precio: 38000 }], total: 760000 },
      { id: "PD-103", clienteId: "CL-002", nombre: "Tostaduría Ejemplo", ciudad: "Bucaramanga", fecha: "2026-08-28", canal: "tienda",
        items: [{ id: "P-CAS", nombre: "Castillo 1 kg", n: 4, precio: 132000 }], total: 528000 },
      { id: "PD-104", clienteId: "CL-003", nombre: "Tienda Ejemplo Pamplona", ciudad: "Pamplona", fecha: "2026-05-18", canal: "directo",
        items: [{ id: "P-CAS", nombre: "Castillo 250 g", n: 8, precio: 38000 }], total: 304000 },
    ],
    espera: [], suscriptores: [],
    /* historial de referencias: una fila por día en que la FNC publicó precio */
    mercado: { historial: [
      { fecha: "2026-09-16", precioCarga: 2005000, ny: 282, trm: 3128, fuente: "manual" },
      { fecha: "2026-09-25", precioCarga: 2105000, ny: 278.6, trm: 3306.86, fuente: "FNC" },
    ], leido: null, error: null },
  };
}

function load() { try { const s = JSON.parse(localStorage.getItem(CONFIG.storageKey)); return s && s.v === 12 ? s : null; } catch { return null; } }
function save() { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(S)); } catch {} }
function idiomaGuardado() { try { return localStorage.getItem("nandez-lang"); } catch { return null; } }

let S = load() || seed();
const UI = { view: "inicio", lang: idiomaGuardado() || (navigator.language || "es").slice(0, 2) === "en" ? "en" : "es",
  atab: "pedidos", animate: true, carrito: [], au: null, q: null, cafe: null, entrada: null, pago: "" };

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtNum = (n, dec = 0) => Number(n || 0).toLocaleString(UI.lang === "en" ? "en-US" : "es-CO", { minimumFractionDigits: dec, maximumFractionDigits: dec });
/* En inglés "$68.000" se lee como 68 dólares: allá va "COP 68,000" */
const cop = (n) => (UI.lang === "en" ? "COP " : "$") + fmtNum(Math.round(n || 0));
/* La subasta va en dólares: "USD 41" y, al lado, lo que da por libra */
const usd = (n) => "USD " + Number(n || 0).toLocaleString(UI.lang === "en" ? "en-US" : "es-CO", { maximumFractionDigits: 0 });
const usdLb = (n) => "USD " + (Number(n || 0) / 2.20462).toLocaleString(UI.lang === "en" ? "en-US" : "es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "/lb";
const copK =(n) => (Math.abs(n) >= 1e6 ? "$" + fmtNum(n / 1e6, 1) + " M" : cop(n));
/* El IVA que ya va DENTRO de un precio al consumidor: $40.000 al 5 % llevan $1.905 */
const ivaDe = (valor) => (CONFIG.iva ? (Number(valor) || 0) * CONFIG.iva / (100 + CONFIG.iva) : 0);
/* Lo que la pasarela se queda de un cobro, con el IVA de su propia comisión */
const comisionPasarela = (valor, pct) => {
  const c = CONFIG.pagos.comision; if (!c) return 0;
  return ((Number(valor) || 0) * (pct == null ? c.pct : pct) / 100) * (1 + c.iva / 100);
};
const isoToday = () => new Date().toISOString().slice(0, 10);
/* Acepta "2026-11-19" y también "2026-11-19T19:00:00-05:00" (la hora del drop).
   Cuando la fecha trae hora, se lee en hora de Colombia: el día del drop es el
   mismo se vea desde Bogotá o desde Berlín. */
const fmtFecha = (iso) => {
  if (!iso) return "";
  const soloDia = /^\d{4}-\d{2}-\d{2}$/.test(String(iso));
  const opt = { day: "numeric", month: "short", year: "numeric" };
  if (!soloDia) opt.timeZone = "America/Bogota";
  return new Date(soloDia ? iso + "T00:00:00" : iso).toLocaleDateString(UI.lang === "en" ? "en-GB" : "es-CO", opt);
};
const slug = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const nextId = (p) => `${p}-${S.seq++}`;
const num = (id, def = 0) => { const el = $("#" + id); const v = el ? parseFloat(el.value) : NaN; return isNaN(v) ? def : v; };
const gramos = (g) => (g >= 1000 ? g / 1000 + " kg" : g + " g");
const prodById = (id) => S.productos.find((p) => p.id === id);
/* La finca de un café. El blend tiene dos: devuelve los nombres y municipios juntos. */
/* La altura que se muestra: la de la finca, o el rango de las dos cuando el
   café es una mezcla. Vacío mientras no se sepa ninguna. */
function alturaDe(p) {
  const ids = p.mezcla || [p.fincaId];
  const hs = ids.map((id) => (S.fincas.find((f) => f.id === id) || {}).altitud).filter(Boolean).sort((a, b) => a - b);
  if (!hs.length) return "";
  return hs[0] === hs[hs.length - 1] ? msnm(hs[0]) : fmtNum(hs[0]) + " – " + msnm(hs[hs.length - 1]);
}
/* ---------- la preventa ----------
   Un café está en preventa cuando se vende antes de tener existencias: se paga
   ahora y se despacha el día del lanzamiento. No es lo mismo que agotado —ese
   se vendió— ni que "próximamente" —ese ni siquiera se puede pedir—. */
const preventaAbierta = () => !!(CONFIG.preventa && CONFIG.preventa.activa && CONFIG.lanzamiento && new Date(CONFIG.lanzamiento + "T23:59:59-05:00") > new Date());
const enPreventa = (p) => preventaAbierta() && !p.proximamente && !p.variantes.some((x) => x.stock > 0);
const entregaPreventa = () => (CONFIG.preventa && CONFIG.preventa.entregaDesde) || CONFIG.lanzamiento;
/* Cuántos días faltan para abrir. 0 el mismo día; negativo si ya pasó. */
function faltanDias() {
  if (!CONFIG.lanzamiento) return null;
  const hoy = new Date(isoToday() + "T00:00:00");
  return Math.round((new Date(CONFIG.lanzamiento + "T00:00:00") - hoy) / 864e5);
}
/* El precio que se cobra hoy: el de preventa si lo hay, si no el de siempre. */
const precioHoy = (p, v) => (enPreventa(p) && CONFIG.preventa.precio ? CONFIG.preventa.precio : v.precio);
/* Cuántas se pueden pedir de una presentación. En preventa no hay inventario
   todavía: el tope es el cupo anunciado, y sin cupo no hay tope. */
const topeDe = (p, v) => (enPreventa(p) ? (CONFIG.preventa.cupo ? quedanPreventa(v) : Infinity) : v.stock);
/* Lo que queda del cupo de una presentación. La hoja lleva la cuenta para todos
   ("P-PAR-250-pre"); mientras no haya reservas, o sin hoja, es el cupo entero. */
const quedanPreventa = (v) => (v.cupoQueda != null ? v.cupoQueda : CONFIG.preventa.cupo || 0);
/* "preventa, sale el 20 de nov": va junto a la forma (en grano, molido) en el
   carrito, el mensaje del pedido, la hoja y los correos. */
const rotuloPreventa = (en = UI.lang === "en") => (en ? "pre-order, ships " : "preventa, sale el ") + fmtFecha(entregaPreventa());

/* La franja del lanzamiento. La fecha va en el HTML armado, para que la vea
   quien llega sin JavaScript y para que un crawler la lea; los días que faltan
   los vuelve a contar el navegador al cargar, porque el build no corre cada
   día y el número se quedaría viejo. Desaparece sola cuando la fecha pasa. */
function cuentaRegresiva(en) {
  const d = faltanDias();
  if (d === null || d < 0) return null;
  return d === 0 ? (en ? "today" : "es hoy") : d === 1 ? (en ? "tomorrow" : "es mañana") : (en ? `in ${d} days` : `faltan ${d} días`);
}
/* ¿Hay algún café que se pueda pedir hoy mismo, con bolsas en bodega? De aquí
   cuelga todo lo que dice "a la venta": si se agota, deja de decirlo solo. */
const enVenta = (p) => !p.proximamente && p.variantes.some((x) => x.stock > 0);
const hayVenta = () => S.productos.some(enVenta);
/* Pasado el lanzamiento, la franja deja de contar días y dice que está abierto. */
function franjaVenta(en) {
  if (!hayVenta()) return "";
  const desde = Math.min(...S.productos.filter(enVenta).map((p) => principal(p).precio));
  return `<aside class="g-franja venta" id="g-franja">
    <a href="${ruta("cafes")}" data-act="go" data-to="cafes">
      <b>${en ? "We are open" : "Ya abrimos"}</b>
      <span>${en ? "Coffee on sale" : "Café a la venta"}</span>
      <i>${en ? `from ${cop(desde)}` : `desde ${cop(desde)}`}</i>
      <em>${en ? "Order yours" : "Pide el tuyo"}</em>
    </a></aside>`;
}
function franjaLanzamiento(en) {
  const cuenta = cuentaRegresiva(en);
  if (!cuenta || hayVenta()) return franjaVenta(en);
  return `<aside class="g-franja" id="g-franja">
    <a href="${ruta("cafes")}" data-act="go" data-to="cafes">
      <b>${en ? "Launch" : "Lanzamiento"}</b>
      <span>${esc(fmtFecha(CONFIG.lanzamiento))}</span>
      <i data-cuenta>${esc(cuenta)}</i>
      <em>${en ? "Reserve yours" : "Reserva la tuya"}</em>
    </a></aside>`;
}

const fincaDe = (p) => {
  if (!p.mezcla) return S.fincas.find((f) => f.id === p.fincaId) || {};
  const fs = p.mezcla.map((id) => S.fincas.find((f) => f.id === id)).filter(Boolean);
  return { finca: fs.map((f) => tr(f.finca)).join(" + "), municipio: [...new Set(fs.map((f) => f.municipio))].join(UI.lang === "en" ? " and " : " y "), mezcla: true };
};
const esMolido = (p) => p.sale && p.sale.es === "Molido";

function precioComiteKg(factor = CONFIG.fnc.factorBase) {
  return (CONFIG.fnc.precioCarga * (CONFIG.fnc.factorBase / factor)) / 125;
}
const pesoSeco12 = (kg, humedad) => (humedad > 12 ? kg * ((100 - humedad) / 88) : kg);
const kgExcelso = (kgPergamino, factor) => kgPergamino * (70 / factor);

/* Referencias del día guardadas en el navegador */
function aplicarCfgGuardada() {
  if (S.cfg?.fnc) Object.assign(CONFIG.fnc, S.cfg.fnc);
  if (S.cfg?.mercado) Object.assign(CONFIG.mercado, S.cfg.mercado);
}


/* Molienda: el grosor, con el método entre paréntesis para que se entienda */
const MOLIENDAS = [
  { id: "grano", es: "En grano (la muelo yo)", en: "Whole bean (I grind it)" },
  { id: "extrafina", es: "Extrafina · café turco", en: "Extra fine · Turkish" },
  { id: "fina", es: "Fina · espresso", en: "Fine · espresso" },
  { id: "media-fina", es: "Media fina · moka italiana, V60, Aeropress", en: "Medium fine · moka pot, V60, Aeropress" },
  { id: "media", es: "Media · cafetera de goteo, Chemex", en: "Medium · drip, Chemex" },
  { id: "gruesa", es: "Gruesa · prensa francesa", en: "Coarse · French press" },
  { id: "extragruesa", es: "Extragruesa · cold brew", en: "Extra coarse · cold brew" },
];

/* ---------- SUSCRIPCIÓN ----------
   Tres planes para la casa y uno para cafeterías. Viven aquí y no en los
   datos guardados, para que nadie vea precios viejos.
   Cada plan se paga de dos formas:
     · mes a mes: una inscripción (el kit y el primer envío) y luego la mensualidad;
     · 6 envíos por adelantado: un solo pago, más barato.
   Y con kit o sin él ("ya tengo mi equipo").
   Cuentas y razones: docs/10_propuesta_suscripciones.md */
const KITS = {
  esencial: { nombre: { es: "Kit Esencial", en: "Essential kit" },
    trae: { es: ["Gotero cónico tipo V60", "100 filtros", "Cuchara medidora", "Guía de preparación"],
            en: ["V60-style cone dripper", "100 filters", "Measuring scoop", "Brewing guide"] } },
  completo: { nombre: { es: "Kit Completo", en: "Complete kit" },
    trae: { es: ["Gotero cónico tipo V60", "100 filtros", "Servidor de vidrio 600 ml", "Balanza con temporizador", "Guía de preparación"],
            en: ["V60-style cone dripper", "100 filters", "600 ml glass server", "Scale with timer", "Brewing guide"] } },
  barista: { nombre: { es: "Kit Barista", en: "Barista kit" },
    trae: { es: ["Todo el Kit Completo", "Tetera cuello de cisne", "Molino manual de muela cónica"],
            en: ["Everything in the Complete kit", "Gooseneck kettle", "Conical burr hand grinder"] } },
};
/* Los precios salen de lo que cuesta el mismo café suelto, no al revés:
   250 g sueltos valen la bolsa + el envío, y la suscripción da ~10 % sobre
   el café y regala el envío. Si cambia el precio de la bolsa o el del envío,
   hay que rehacer esta cuenta o el plan vuelve a costar más que comprar
   suelto, que es donde estaba. El kit y los descuentos por adelantado se
   mantuvieron como estaban. */
const PLANES = [
  { id: "semilla", nombre: { es: "Semilla", en: "Seed" }, kit: "esencial",
    para: { es: "Tu entrada al parche: una bolsa al mes", en: "Your way into the crew: a bag a month" },
    mes: 48000, inscripcion: 145000, seisKit: 334000, seisSinKit: 266000, molienda: "media-fina", gramos: 250,
    cada: { es: ["250 g de la finca del mes", "20 filtros", "Molida como la pidas", "La receta del mes, en video"],
            en: ["250 g from the farm of the month", "20 filters", "Ground however you ask", "The month's recipe, on video"] } },
  { id: "cosecha", nombre: { es: "Cosecha", en: "Harvest" }, kit: "completo", destacado: true,
    para: { es: "Dos fincas al mes, para comparar y presumir", en: "Two farms a month, to compare and show off" },
    mes: 84000, inscripcion: 298000, seisKit: 578000, seisSinKit: 468000, molienda: "media-fina", gramos: 500,
    cada: { es: ["2 × 250 g de dos fincas distintas", "40 filtros", "Molida como la pidas", "La receta del mes, en video", "Los lotes nuevos, antes que nadie"],
            en: ["2 × 250 g from two different farms", "40 filters", "Ground however you ask", "The month's recipe, on video", "New lots before anyone else"] } },
  /* El escalón de arriba es la barra, no un recargo: antes costaba $10.000 más
     que Cosecha por "algo del oficio cada tres meses", que no es un plan.
     Va en kilos, así que no lleva kit de bienvenida ni seis envíos por
     adelantado: `plano` dice que se cobra mes a mes y ya. */
  { id: "barista", nombre: { es: "Barista", en: "Barista" }, plano: true,
    para: { es: "Para barras que no sirven cualquier café", en: "For bars that do not pour just any coffee" },
    mes: 240000, molienda: "grano", gramos: 2000,
    cada: { es: ["2 kg en grano cada mes", "Tostión a tu perfil", "Material para tu carta", "¿Más de 2 kg? Te cotizamos"],
            en: ["2 kg whole bean every month", "Roast to your profile", "Menu material", "More than 2 kg? Ask for a quote"] } },
];
/* El plan de cafetería se fundió en Barista. Esto queda para que el panel
   siga sabiendo leer las suscripciones registradas con el id viejo. */
const CAFETERIA = { id: "cafeteria", nombre: { es: "Cafetería", en: "Café" }, mes: 240000,
  desc: { es: "Dos kilos de Castillo en grano cada mes, con el envío y la tostión a tu perfil. Si necesitas más, lo cotizamos.",
          en: "Two kilos of whole bean Castillo a month, shipping and your roast profile included. Need more, we quote it." },
  incluye: { es: ["2 kg en grano cada mes", "Envío incluido", "Tostión a tu perfil", "Material para tu carta", "¿Más de 2 kg? Te cotizamos"],
             en: ["2 kg whole bean monthly", "Shipping included", "Roast to your profile", "Menu material", "More than 2 kg? Ask for a quote"] } };

/* Lo que cuesta cada forma de pago y cuánto se ahorra frente a mes a mes (seis envíos). */
/* Lo que costaría el mismo café comprado suelto en la tienda, con su envío.
   Se lee del precio de la bolsa, así que si la bolsa sube, la comparación
   sube con ella y nunca queda prometiendo un ahorro que ya no existe. */
function sueltoEquivalente(p) {
  const prod = S.productos.find((x) => !x.proximamente) || S.productos[0];
  const bolsa = prod && principal(prod).precio;
  if (!p.gramos || !bolsa) return 0;
  const cafe = (p.gramos / 250) * bolsa;
  return cafe + (cafe >= CONFIG.envio.gratisDesde ? 0 : CONFIG.envio.costo);
}

function precioPlan(p, conKit, seis) {
  if (p.plano) return { luego: p.mes };
  if (conKit && seis) return { total: p.seisKit, ahorro: p.inscripcion + 5 * p.mes - p.seisKit };
  if (conKit) return { hoy: p.inscripcion, luego: p.mes };
  if (seis) return { total: p.seisSinKit, ahorro: 6 * p.mes - p.seisSinKit };
  return { luego: p.mes };
}

/* ---------- ACCESORIOS Y MERCH ----------
   Todavía no hay precios ni fotos: cada pieza sale como "próximamente" y recoge
   correos. Las de preparar son las mismas de los kits de la suscripción.
   Cuando haya precio, poner `precio` y quitar `proximamente`. */
const ACCESORIOS = [
  { id: "A-V60", grupo: "preparar", color: "#2F5A3C", proximamente: true, nombre: { es: "Gotero cónico tipo V60", en: "V60-style cone dripper" },
    desc: { es: "El método con el que arranca la Ruta Nandez.", en: "The method the Nandez route starts with." } },
  { id: "A-FIL", grupo: "preparar", color: "#9A6610", proximamente: true, nombre: { es: "Filtros de papel × 100", en: "Paper filters × 100" },
    desc: { es: "Para el gotero. Sin sabor a papel si los enjuagas antes.", en: "For the dripper. No paper taste if you rinse them first." } },
  { id: "A-MOL", grupo: "preparar", color: "#141210", proximamente: true, nombre: { es: "Molino manual de muela cónica", en: "Conical burr hand grinder" },
    desc: { es: "Para los cafés en grano: muele justo antes de prepararlo.", en: "For the whole bean coffees: grind right before brewing." } },
  { id: "A-BAL", grupo: "preparar", color: "#2C4FA3", proximamente: true, nombre: { es: "Balanza con temporizador", en: "Scale with timer" },
    desc: { es: "Quince gramos, doscientos cincuenta mililitros, tres minutos.", en: "Fifteen grams, two hundred fifty millilitres, three minutes." } },
  { id: "A-TET", grupo: "preparar", color: "#C9381A", proximamente: true, nombre: { es: "Tetera cuello de cisne", en: "Gooseneck kettle" },
    desc: { es: "Para verter despacio y en círculos.", en: "To pour slowly, in circles." } },
  { id: "A-SRV", grupo: "preparar", color: "#6B645C", proximamente: true, nombre: { es: "Servidor de vidrio 600 ml", en: "600 ml glass server" },
    desc: { es: "Para dos tazas, o una muy larga.", en: "For two cups, or one very long one." } },
  { id: "M-CAM", grupo: "merch", foto: "/img/productos/m-cam.jpg", color: "#C9381A", proximamente: true, nombre: { es: "Camiseta Nandez Coffee Gang", en: "Nandez Coffee Gang T-shirt" },
    desc: { es: "Déjanos tu correo y te avisamos el día que salga.", en: "Leave your email and we will tell you the day it is out." } },
  { id: "M-GOR", grupo: "merch", foto: "/img/productos/m-gor.jpg", color: "#141210", proximamente: true, nombre: { es: "Gorra Nandez", en: "Nandez cap" },
    desc: { es: "Déjanos tu correo y te avisamos el día que salga.", en: "Leave your email and we will tell you the day it is out." } },
  { id: "M-TAZ", grupo: "merch", foto: "/img/productos/m-taz.jpg", color: "#2F5A3C", proximamente: true, nombre: { es: "Taza de cerámica", en: "Ceramic mug" },
    desc: { es: "Déjanos tu correo y te avisamos el día que salga.", en: "Leave your email and we will tell you the day it is out." } },
  { id: "M-TOT", grupo: "merch", foto: "/img/productos/m-tot.jpg", color: "#9A6610", proximamente: true, nombre: { es: "Bolsa de tela", en: "Tote bag" },
    desc: { es: "Déjanos tu correo y te avisamos el día que salga.", en: "Leave your email and we will tell you the day it is out." } },
];
const itemById = (id) => prodById(id) || ACCESORIOS.find((a) => a.id === id);
const accesoriosVisibles = () => ACCESORIOS.filter((a) => CONFIG.accesoriosVisibles.includes(a.grupo));
const conPreparar = () => CONFIG.accesoriosVisibles.includes("preparar");

/* ---------- SEO: sitio, rutas y textos de cada página ---------- */
CONFIG.sitio = "https://www.nandezcoffee.com";   // el dominio propio; nandezcoffee.com redirige aquí

const RUTAS = {
  es: { inicio: "", tienda: "tienda", accesorios: "accesorios", cafes: "cafes", cafe: "cafe", subasta: "subasta", suscripcion: "suscripcion", diario: "diario", entrada: "diario",
        drops: "drops", drop: "drop", gang: "nandez-coffee-gang",
        contacto: "contacto", envios: "envios-y-devoluciones", terminos: "terminos", privacidad: "privacidad" },
  en: { inicio: "", tienda: "shop", accesorios: "accessories", cafes: "coffees", cafe: "coffee", subasta: "auction", suscripcion: "subscription", diario: "journal", entrada: "journal",
        drops: "drops", drop: "drop", gang: "nandez-coffee-gang",
        contacto: "contact", envios: "shipping-and-returns", terminos: "terms", privacidad: "privacy" },
};
/* La miga de pan: el camino desde el inicio hasta la página donde estás.
   Google la usa para mostrar "nandezcoffee.com › Tienda › Cafés" debajo del
   título en vez de la dirección cruda, y a un asistente le dice dónde encaja
   cada página.

   Refleja la jerarquía que la página ya enseña arriba de cada título
   ("— TIENDA · CAFÉS DE ESPECIALIDAD"), no una inventada. Devuelve [] en el
   inicio y en el 404: una miga de un solo eslabón no dice nada. */
function migas(view, id) {
  const en = UI.lang === "en";
  const casa = [en ? "Home" : "Inicio", "inicio"];
  const tienda = [t("nav_tienda"), "tienda"];
  const cafes = [t("nav_cafes_esp"), "cafes"];
  const legal = { contacto: en ? "Contact" : "Contacto", envios: en ? "Shipping and returns" : "Envíos y devoluciones",
                  terminos: en ? "Terms" : "Términos", privacidad: en ? "Privacy" : "Privacidad" };
  if (view === "inicio" || view === "noencontrada") return [];
  if (view === "tienda") return [casa, tienda];
  if (view === "cafes") return [casa, tienda, cafes];
  if (view === "accesorios") return [casa, tienda, [t("nav_accesorios"), "accesorios"]];
  if (view === "cafe") {
    const pr = prodById(id);
    return [casa, tienda, cafes, ...(pr ? [[tx(pr.nombre), "cafe", pr.id]] : [])];
  }
  if (view === "entrada") {
    const e = S.entradas.find((x) => x.id === id);
    return [casa, [t("nav_diario"), "diario"], ...(e ? [[tx(e.titulo), "entrada", e.id]] : [])];
  }
  if (view === "drop") return [casa, [t("nav_drops"), "drops"], ["Drop " + CONFIG.drop.n, "drop", CONFIG.drop.n]];
  const sueltas = { suscripcion: t("nav_suscripcion"), diario: t("nav_diario"), subasta: t("nav_subasta"),
                    drops: t("nav_drops"), gang: t("nav_gang"), ...legal };
  return sueltas[view] ? [casa, [sueltas[view], view]] : [];
}

const slugEntrada = (e) => slug(tx(e.titulo)).slice(0, 60);
/* ¿La sección está prendida? (ver CONFIG.ocultas). Una entrada del diario va con el diario. */
const conocido = (s) => !!s && !/por confirmar|pendiente/i.test(String(s));
const historiaPublica = (f) => (f && !f.pendiente && f.historia ? tx(f.historia) : "");
const visible = (v) => !CONFIG.ocultas.includes(v === "entrada" ? "diario" : v === "drop" ? "drops" : v);
/* Qué pestaña del menú se marca en cada vista: todo lo de la tienda cae en "Tienda" */
const seccionNav = (v) => (["tienda", "cafes", "cafe", "accesorios"].includes(v) ? "tienda" : v === "entrada" ? "diario" : v === "drop" ? "drops" : v);
/* El drop: sus datos y en qué momento está. Un dato en cero es un dato que falta. */
const D = () => CONFIG.drop;
const dropFecha = () => (D().fecha ? new Date(D().fecha) : null);
/* La hora en que abre para la gang: la ventaja antes de la apertura pública */
const dropFechaGang = () => { const f = dropFecha(); return f ? new Date(f.getTime() - D().ventaja * 3600 * 1000) : null; };
const dropRestantes = () => Math.max(0, (D().bolsas || 0) - (D().vendidas || 0));
const dropAgotado = () => D().estado === "agotado" || (D().bolsas > 0 && dropRestantes() === 0);
const dropAbierto = () => D().estado === "abierto" && !dropAgotado();
const dropCafe = () => (D().cafe ? prodById(D().cafe) : null);

function ruta(view, id, lang) {
  const L = lang || UI.lang, base = L === "en" ? "/en/" : "/";
  const enIdioma = (o) => (o && typeof o === "object" ? (o[L] ?? o.es) : o);
  const R = RUTAS[L] || RUTAS.es;
  if (view === "cafe" && id) { const p = prodById(id); return p ? base + R.cafe + "-" + slug(enIdioma(p.nombre)) : base + R.cafes; }
  /* El drop lleva su número en la dirección (/drop-001) y esa dirección no cambia nunca:
     es la que va en la bolsa, en la bio y en el canal de WhatsApp. */
  if (view === "drop") return base + R.drop + "-" + (id || CONFIG.drop.n);
  if (view === "entrada" && id) { const e = S.entradas.find((x) => x.id === id); return e ? base + R.entrada + "-" + slug(enIdioma(e.titulo)).slice(0, 60) : base + R.diario; }
  /* sin barra final: Vercel redirige /en/ a /en (trailingSlash: false) y la dirección oficial no debe redirigir */
  const out = base + (R[view] ?? "");
  return out.length > 1 && out.endsWith("/") ? out.slice(0, -1) : out;
}
/* ¿La dirección es de la versión en inglés? /en o /en/…, nunca /envios-y-devoluciones */
const esIngles = (path) => /^\/en(\/|$)/.test(String(path));
function vistaDeRuta(path) {
  const p = String(path).replace(/^\/(en(\/|$))?/, "").replace(/\.html$/, "").replace(/\/$/, "");
  if (!p || p === "index" || p.endsWith("nandez")) return { view: "inicio" };   // nandez.html: la tienda en un archivo
  /* /drop-001: si el número no es el del drop de ahora, lleva al listado en vez de dar 404.
     Una dirección de drop que alguien guardó o imprimió no se rompe. */
  if (p.startsWith("drop-")) { if (!visible("drops")) return { view: "noencontrada" };
    return p.slice(5) === CONFIG.drop.n ? { view: "drop" } : { view: "drops" }; }
  const pre = ["cafe-", "coffee-"].find((x) => p.startsWith(x));
  if (pre) { const s = p.slice(pre.length), pr = S.productos.find((x) => slug(x.nombre.es) === s || slug(x.nombre.en) === s); return pr ? { view: "cafe", id: pr.id } : { view: "cafes" }; }
  const preE = ["diario-", "journal-"].find((x) => p.startsWith(x));
  if (preE) { if (!visible("diario")) return { view: "noencontrada" };
    const s = p.slice(preE.length), e = S.entradas.find((x) => slug(x.titulo.es).slice(0, 60) === s || slug(x.titulo.en).slice(0, 60) === s); return e ? { view: "entrada", id: e.id } : { view: "diario" }; }
  for (const R of [RUTAS.es, RUTAS.en]) { const v = Object.keys(R).find((k) => R[k] === p && !["cafe", "entrada", "drop"].includes(k)); if (v) return visible(v) ? { view: v } : { view: "noencontrada" }; }
  return { view: "noencontrada" };
}

/* Título y descripción por página, escritos para buscar "café de origen",
   "café especial de Norte de Santander" y "subasta de café Geisha". */
function meta(view, id) {
  view = view || UI.view; id = id || null;
  const en = UI.lang === "en", marca = CONFIG.marca;
  const p = (view === "cafe" && id && prodById(id)) || S.productos[0];
  const e = (view === "entrada" && id && S.entradas.find((x) => x.id === id)) || S.entradas[0];
  const limpio = (s) => String(s).replace(/^PEND\w+[:.]\s*/i, "");
  const M = {
    inicio: en
      ? { t: marca + " · Single origin Colombian coffee from Norte de Santander",
          d: "A coffee-growing family from Chinácota, Colombia. We buy small lots from farms across Norte de Santander and roast them under our own name: two single farm coffees, whole bean or ground, and a ground blend of the two.",
          /* ot y od: lo que se ve al compartir el link (WhatsApp corta en unos 100 caracteres). Sin ellos, salen t y d. */
          ot: marca + " · Your farm coffee plug", od: (hayVenta() ? "On sale now. " : "") + "Every bag carries its farm, its grower and its score. Coffee from Norte de Santander with a name of its own." }
      : { t: marca + " · Café de origen de Norte de Santander",
          d: "Familia cafetera de Chinácota. Compramos lotes pequeños en fincas de Norte de Santander y los tostamos con nuestro nombre: dos cafés de una sola finca, en grano o molidos, y un blend molido de los dos.",
          ot: marca + " · Tu plug de café de finca", od: (hayVenta() ? "Ya a la venta. " : "") + "Cada bolsa trae su finca, su productor y su puntaje. Café de Norte de Santander con nombre propio." },
    tienda: en
      ? { t: "Shop · " + marca, d: "Specialty coffee from Norte de Santander, whole bean and ground, plus brewing gear and Nandez Coffee Gang merch." }
      : { t: "Tienda · " + marca, d: "Café de especialidad de Norte de Santander, en grano y molido, accesorios para prepararlo y merch Nandez Coffee Gang." },
    accesorios: en
      ? (conPreparar()
          ? { t: "Brewing gear and merch · " + marca, d: "Cone dripper, filters, hand grinder, scale, gooseneck kettle and Nandez Coffee Gang merch. Coming soon: leave your email." }
          : { t: "Nandez Coffee Gang merch", d: "T-shirt, cap, mug and tote bag from Nandez Coffee Gang. Coming soon: leave your email and we tell you the day it is out." })
      : (conPreparar()
          ? { t: "Accesorios y merch · " + marca, d: "Gotero, filtros, molino manual, balanza, tetera cuello de cisne y merch Nandez Coffee Gang. Próximamente: deja tu correo." }
          : { t: "Merch Nandez Coffee Gang", d: "Camiseta, gorra, taza y bolsa de tela de Nandez Coffee Gang. Próximamente: deja tu correo y te avisamos el día que salga." }),
    cafes: en
      ? { t: "Specialty coffee · " + marca,
          d: "Three medium roast coffees from Norte de Santander: Castillo (El Roble farm, Ragonvalia) and Cenicafé 1 (El Paraíso farm, Chinácota), whole bean or ground, and a blend of the two, already ground. Shipped countrywide." }
      : { t: "Cafés de especialidad · " + marca,
          d: "Tres cafés de Norte de Santander con tostión media: Castillo (Finca El Roble, Ragonvalia) y Cenicafé 1 (Finca El Paraíso, Chinácota), en grano o molidos, y un blend de los dos, ya molido. Envío a todo el país." },
    cafe: en
      ? (p.proximamente
          ? { t: tx(p.nombre) + (esMolido(p) ? " · ground coffee" : " · whole bean coffee") + ", coming soon · " + marca,
              d: tx(p.nombre) + " (" + tx(p.sub) + "): medium roast, " + (esMolido(p) ? "ground" : "whole bean") + ", from Norte de Santander. Data sheet and price to be confirmed; leave your email and we tell you the day it is out." }
          : { t: tx(p.nombre) + (p.puntaje ? " · " + p.puntaje + " SCA" : "") + " · coffee from " + (fincaDe(p).municipio || "Colombia") + " · " + marca,
              d: tx(p.nombre) + ": " + p.variedad
                + (conocido(p.proceso) ? " " + p.proceso.toLowerCase() : "")
                + (alturaDe(p) ? " grown at " + alturaDe(p).replace(" m a.s.l.", " m") : "")
                + (fincaDe(p).municipio ? " in " + fincaDe(p).municipio : "")
                + (p.puntaje ? ", " + p.puntaje + " SCA points" : "")
                + ". Notes of " + tx(p.notas).join(", ").toLowerCase()
                + ". " + tx(saleDe(p, p.variantes[0])) + ", from " + cop(p.variantes[0].precio) + "." })
      : (p.proximamente
          ? { t: tx(p.nombre) + (esMolido(p) ? " · café molido" : " · café en grano") + ", próximamente · " + marca,
              d: tx(p.nombre) + " (" + tx(p.sub) + "): tostión media, " + (esMolido(p) ? "molido" : "en grano") + ", de Norte de Santander. Ficha y precio por confirmar; deja tu correo y te avisamos el día que salga." }
          : { t: tx(p.nombre) + (p.puntaje ? " · " + p.puntaje + " SCA" : "") + " · café de " + (fincaDe(p).municipio || "Colombia") + " · " + marca,
              d: tx(p.nombre) + ": " + p.variedad
                + (conocido(p.proceso) ? " " + p.proceso.toLowerCase() : "")
                + (alturaDe(p) ? " cultivado a " + alturaDe(p) : "")
                + (fincaDe(p).municipio ? " en " + fincaDe(p).municipio : "")
                + (p.puntaje ? ", con " + p.puntaje + " puntos SCA" : "")
                + ". Notas de " + tx(p.notas).join(", ").toLowerCase()
                + ". " + tx(saleDe(p, p.variantes[0])) + ", desde " + cop(p.variantes[0].precio) + "." }),
    subasta: en
      ? { t: "Live Geisha coffee auction · " + marca,
          d: "Bid in US dollars for a single 30 kg Geisha microlot of green coffee from Toledo, Norte de Santander, Colombia: reserve price, verified bidders and a 100 g sample to cup first." }
      : { t: "Subasta de café Geisha en vivo · " + marca,
          d: "Puja en dólares por un solo microlote de 30 kg de Geisha verde de Toledo, Norte de Santander: precio de reserva, postores verificados y muestra de 100 g para catar antes." },
    contacto: en
      ? { t: "Contact · " + marca, d: "Write to the Nandez family: orders, cafés and roasters, and questions about our coffee from Chinácota, Norte de Santander." }
      : { t: "Contacto · " + marca, d: "Escríbele a la familia Nandez: pedidos, cafeterías y tostadores, y preguntas sobre nuestro café de Chinácota, Norte de Santander." },
    envios: en
      ? { t: "Shipping and refund policy · " + marca, d: "What shipping costs, how long it takes to reach each city in Colombia and what we do if your coffee arrives damaged." }
      : { t: "Política de envíos y reembolso · " + marca, d: "Cuánto cuesta el envío, cuánto tarda en llegar a cada ciudad de Colombia y qué hacemos si tu café llega mal." },
    terminos: en
      ? { t: "Terms of sale · " + marca, d: "How buying from Nandez Coffee works: prices, payment, shipping and subscription." }
      : { t: "Términos y condiciones · " + marca, d: "Cómo funciona comprarle a Nandez Coffee: precios, pago, envío y suscripción." },
    privacidad: en
      ? { t: "Privacy policy · " + marca, d: "What personal data we collect, what we use it for and how to ask us to change or delete it." }
      : { t: "Política de privacidad · " + marca, d: "Qué datos personales pedimos, para qué los usamos y cómo pedirnos que los cambiemos o los borremos (Ley 1581 de 2012)." },
    suscripcion: en
      ? { t: "Colombian coffee subscription · " + marca,
          d: "Freshly roasted Colombian specialty coffee every month, from COP " + fmtNum(Math.min(...PLANES.map((x) => x.mes))) + ". One or two farms per shipment, with the lot data sheet. Cancel anytime." }
      : { t: "Suscripción de café colombiano · " + marca,
          d: "Café especial recién tostado cada mes, desde $" + fmtNum(Math.min(...PLANES.map((x) => x.mes))) + ". Una o dos fincas por envío, con la ficha del lote. Cancelas cuando quieras." },
    /* Drops y gang: el título y la descripción llevan las palabras que la gente busca
       ("café de finca", "lotes numerados", "Norte de Santander"); la jerga de la marca
       va en el H1 y en el cuerpo. Las dos cosas caben sin pelearse. */
    drops: en
      ? { t: "Drops: single farm coffee in numbered lots · " + marca,
          d: "Every drop is a small lot from one farm in Norte de Santander: out on one day, at one hour, each bag numbered. When it is gone, it is gone." }
      : { t: "Drops: café de finca en lotes numerados · " + marca,
          d: "Cada drop es un lote pequeño de una finca de Norte de Santander: sale un día y a una hora, con su número de bolsa, y cuando se acaba no vuelve." },
    drop: (() => {
      const d = CONFIG.drop, n = d.n, f = dropCafe(), mun = (f && fincaDe(f).municipio) || "";
      const cuantas = d.bolsas ? fmtNum(d.bolsas) + (en ? " numbered bags" : " bolsas numeradas") : (en ? "numbered bags" : "bolsas numeradas");
      if (dropAgotado()) return en
        ? { t: `Drop ${n} · sold out · ${marca}`,
            d: `Drop ${n} sold out: ${cuantas} of whole bean coffee from Norte de Santander, and we are not roasting more of that lot. The next drop is announced in ${CONFIG.comunidad} first.` }
        : { t: `Drop ${n} · agotado · ${marca}`,
            d: `El Drop ${n} se agotó: eran ${cuantas} de café en grano de Norte de Santander y no vamos a tostar más de ese lote. El próximo se avisa primero en ${CONFIG.comunidad}.` };
      if (!d.fecha || !d.precio) return en
        ? { t: `Drop ${n} · single farm coffee from Norte de Santander · ${marca}`,
            d: `Drop ${n}: whole bean coffee from one farm in Norte de Santander, in ${cuantas}. Date and price to be confirmed — join ${CONFIG.comunidad} and you hear it first.` }
        : { t: `Drop ${n} · café de finca de Norte de Santander · ${marca}`,
            d: `Drop ${n}: café en grano de una sola finca de Norte de Santander, en ${cuantas}. Fecha y precio por confirmar: entra a ${CONFIG.comunidad} y te enteras primero.` };
      return en
        ? { t: `Drop ${n} · ${cuantas}${mun ? " from " + mun : ""} · ${marca}`,
            d: `Drop ${n}: ${cuantas} of whole bean coffee${mun ? " from " + mun + ", Norte de Santander" : ""}, at ${cop(d.precio)}. Out ${fmtFecha(d.fecha)}; ${CONFIG.comunidad} buys ${d.ventaja} hours earlier.` }
        : { t: `Drop ${n} · ${cuantas}${mun ? " de " + mun : ""} · ${marca}`,
            d: `Drop ${n}: ${cuantas} de café en grano${mun ? " de " + mun + ", Norte de Santander" : ""}, a ${cop(d.precio)}. Sale el ${fmtFecha(d.fecha)} y ${CONFIG.comunidad} compra ${d.ventaja} horas antes.` };
    })(),
    gang: en
      ? { t: `${CONFIG.comunidad}: buy the drop ${CONFIG.drop.ventaja} hours early`,
          d: `Joining ${CONFIG.comunidad} is free: we tell you about every coffee drop and you buy ${CONFIG.drop.ventaja} hours before everyone else. No spam, just drops and restocks.` }
      : { t: `${CONFIG.comunidad}: compra el drop ${CONFIG.drop.ventaja} horas antes`,
          d: `Entrar a ${CONFIG.comunidad} es gratis: te avisamos cada drop de café y compras ${CONFIG.drop.ventaja} horas antes que todos. Sin spam, solo drops y restocks.` },
    diario: en
      ? { t: "Journal: buying coffee in Norte de Santander · " + marca,
          d: "Farm visits, prices, yield factor, processing and brewing: what we learn buying coffee straight from growers in Norte de Santander." }
      : { t: "Diario: comprar café en Norte de Santander · " + marca,
          d: "Visitas a fincas, precios, factor de rendimiento, beneficio y preparación: lo que aprendemos comprando café directo a los productores de Norte de Santander." },
    entrada: { t: tx(e.titulo) + " · " + marca, d: limpio(tx(e.resumen)).slice(0, 155) },
    noencontrada: { t: (en ? "Page not found · " : "Página no encontrada · ") + marca, d: en ? "This page does not exist." : "Esta página no existe." },
  };
  return M[view] || M.inicio;
}

/* Preguntas que la gente escribe en el buscador y que responden los asistentes de IA.
   En la portada van solo las tres que frenan una compra (`inicio: true`): envío, pago
   y qué pasa si algo sale mal. Las demás siguen en llms.txt, para los asistentes. */
/* Las preguntas que se muestran hoy: la de la subasta sobra mientras la
   subasta esté apagada, y una respuesta a algo que no existe hace daño en
   vez de ayudar. Lo que se pinta y lo que se le declara a Google salen de
   aquí, para que nunca se separen. */
const faqVisibles = () => FAQ().filter((f) => f.inicio && (!f.soloSi || visible(f.soloSi)));

/* Es una función y no una lista fija porque hay respuestas que llevan el precio
   del envío y la fecha de entrega: evaluadas una sola vez al cargar quedarían
   en el idioma de ese momento, y la mitad de ellas saldrían mal en inglés. */
const FAQ = () => [
  { inicio: true, q: { es: "¿Cuánto cuesta el envío y cuándo me llega?", en: "What does shipping cost and when does it arrive?" },
    a: { es: `${preventaAbierta() ? `Los cafés están en preventa: pagas hoy y despachamos el ${fmtFecha(entregaPreventa())}, en el orden en que llegaron las reservas. ` : ""}${cop(CONFIG.envio.costo)} a cualquier ciudad de Colombia, y gratis desde ${cop(CONFIG.envio.gratisDesde)} —que son tres bolsas—. Sale de Cúcuta por ${CONFIG.envio.transportadora} y llega en ${CONFIG.envio.dias.es}; a zonas rurales puede tardar unos días más. Te mandamos la guía al correo para que lo sigas.`,
         en: `${preventaAbierta() ? `The coffees are on pre-order: you pay today and we ship on ${fmtFecha(entregaPreventa())}, in the order reservations arrived. ` : ""}${cop(CONFIG.envio.costo)} anywhere in Colombia, and free from ${cop(CONFIG.envio.gratisDesde)} —that is three bags—. It ships from Cúcuta with ${CONFIG.envio.transportadora} and arrives in ${CONFIG.envio.dias.en}; rural areas can take a few days more. We email you the tracking number.` } },
  { inicio: true, q: { es: "¿Cómo puedo pagar?", en: "How can I pay?" },
    a: { es: "Con tarjeta, PSE o Nequi, por la pasarela de pagos: la tarjeta no pasa por nuestros servidores. Todavía no hacemos pago contraentrega.",
         en: "By card, PSE or Nequi, through the payment gateway: your card never passes through our servers. We do not do cash on delivery yet." } },
  { inicio: true, q: { es: "¿Y si el café no me gusta o llega mal?", en: "What if I do not like the coffee, or it arrives damaged?" },
    a: { es: `Si la bolsa llega rota, mojada o no es lo que pediste, escríbenos a ${CONFIG.correo} dentro de los 5 días siguientes con una foto y tu número de pedido: te la volvemos a enviar o te devolvemos el dinero, por nuestra cuenta. El café es un alimento, así que una vez abierto no lo podemos recibir de vuelta; si te arrepientes antes de que lo despachemos, cancelamos y te devolvemos todo.`,
         en: `If the bag arrives broken, wet or is not what you ordered, write to ${CONFIG.correo} within 5 days with a photo and your order number: we send it again or refund you, at our cost. Coffee is food, so once opened we cannot take it back; if you change your mind before we ship, we cancel and refund you in full.` } },
  { q: { es: "¿Qué es el café de origen y en qué se diferencia del café común?", en: "What is single origin coffee and how is it different?" },
    a: { es: "El café de origen viene de una sola finca y una sola cosecha, no de la mezcla de muchos productores. Por eso se puede saber quién lo cultivó, a qué altura y con qué proceso, y por eso una taza sabe distinta de otra.",
         en: "Single origin coffee comes from one farm and one harvest, not from a blend of many growers. That is why you can know who grew it, at what altitude and with which process, and why one cup tastes different from another." } },
  { q: { es: "¿Cuánto cuesta un café especial colombiano?", en: "How much does Colombian specialty coffee cost?" },
    a: { es: "En 2026 una bolsa de 250 g de café especial en Colombia va entre $35.000 y $70.000, según la variedad y el puntaje de catación. Un Geisha o un lote de subasta cuesta más porque se produce en cantidades muy pequeñas.",
         en: "In 2026 a 250 g bag of specialty coffee in Colombia runs between COP 35,000 and 70,000, depending on variety and cupping score. A Geisha or an auction lot costs more because very little of it exists." } },
  { q: { es: "¿Qué significa el puntaje SCA de un café?", en: "What does the SCA score mean?" },
    a: { es: "Es la calificación de un catador certificado sobre 100 puntos. Desde 80 se considera café especial y desde 86 es excepcional. Publicamos la fecha de la catación, porque el puntaje envejece junto con el café.",
         en: "It is a certified cupper's score out of 100. From 80 it counts as specialty and from 86 it is exceptional. We publish the cupping date, because the score ages along with the coffee." } },
  { q: { es: "¿Por qué se cultiva buen café en Norte de Santander?", en: "Why is good coffee grown in Norte de Santander?" },
    /* Sin alturas ni municipios hasta que estén confirmados los de cada finca:
       esta respuesta la leen los asistentes de IA desde llms.txt. */
    a: { es: "Son montañas con noches frías, que maduran el grano despacio. Es una región menos conocida que Huila o Nariño, y por eso todavía se consiguen microlotes excepcionales a precios sensatos. La altura y la vereda de cada finca van en la ficha de su café.",
         en: "These are mountains with cold nights, which ripen the cherry slowly. It is a lesser known region than Huila or Nariño, so exceptional microlots can still be found at sensible prices. Each farm's altitude and village are on its coffee's data sheet." } },
  { soloSi: "subasta", q: { es: "¿Cómo funciona una subasta de café?", en: "How does a coffee auction work?" },
    a: { es: "Se publica un lote pequeño con su puntaje y su ficha, se abre con un precio de salida y los compradores pujan en dólares por kilo de café verde. Se adjudica solo si se alcanza el precio de reserva y participan al menos tres compradores distintos.",
         en: "A small lot is published with its score and data sheet, opens at a starting price and buyers bid in US dollars per kilo of green coffee. It is awarded only if the reserve price is met and at least three different buyers take part." } },
  { q: { es: "¿Le compran directo al productor?", en: "Do you buy directly from the grower?" },
    a: { es: "Sí. Vamos a la finca y medimos el factor de rendimiento y la humedad delante del productor. No hay intermediarios entre la finca y la bolsa.",
         en: "Yes. We go to the farm and measure yield factor and moisture in front of the grower. There are no middlemen between the farm and the bag." } },
];

/* ---------- montaña: la altitud como firma visual ---------- */
function rng(seedStr) {
  let a = 0; for (const ch of String(seedStr)) a = (a * 31 + ch.charCodeAt(0)) >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function ridge(o, { w = 320, h = 150, dark = false, label = true } = {}) {
  const r = rng(o.id || o.finca || "x"), alt = +(o.altitud?.v ?? o.altitud) || 1500, tt = Math.min(1, Math.max(0.08, (alt - 1000) / 1200));
  const col = PROC_COLOR[o.proceso?.v ?? o.proceso] || "#6a5646";
  const peakX = w * (0.5 + r() * 0.3), peakY = h * (0.92 - tt * 0.6);
  const layer = (amp, off, jit) => {
    let d = `M0 ${h}`;
    for (let i = 0; i <= 14; i++) {
      const x = (w * i) / 14, dist = Math.abs(x - peakX) / w;
      const y = Math.min(h, Math.max(peakY + off, peakY + off + dist * h * amp + (r() - 0.5) * jit));
      d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d + ` L${w} ${h} Z`;
  };
  /* una sola tinta, sin degradados (línea gráfica) */
  const lineCol = dark ? "rgba(230,215,195,.55)" : "rgba(74,46,27,.45)";
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${layer(0.5, h * 0.12, 14)}" fill="${col}" opacity="${dark ? 0.35 : 0.22}"/>
    <path class="front" d="${layer(1.05, 0, 10)}" fill="${col}" opacity="${dark ? 0.9 : 0.8}"/>
    ${label ? `<line x1="0" x2="${w}" y1="${peakY}" y2="${peakY}" stroke="${lineCol}" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` : ""}
  </svg>${label ? `<span class="alt-label" style="top:${((peakY / h) * 100).toFixed(1)}%">${msnm(alt)}</span>` : ""}`;
}

/* ---------- ventas: cliente y atribución al lote (lo usan la tienda y el panel) ---------- */
const bolsasLibres = (c) => Math.max(0, Math.round((c.bolsas || 0) - (c.bolsasVendidas || 0)));

function upsertCliente(nombre, ciudad, tel) {
  let cl = S.clientes.find((x) => x.nombre.toLowerCase() === nombre.toLowerCase());
  if (cl) { cl.tel = tel || cl.tel; cl.ciudad = ciudad || cl.ciudad; return cl; }
  cl = { id: nextId("CL"), nombre, tipo: "Cliente", ciudad, tel };
  S.clientes.unshift(cl);
  return cl;
}

/* Cada venta descuenta del lote que produjo ese café (admite fracciones: muestras de 100 g) */
function atribuirVenta(producto, unidades, valor) {
  const c = S.compras.find((x) => x.id === producto.loteId); if (!c || !unidades) return;
  c.bolsasVendidas = (c.bolsasVendidas || 0) + unidades;
  c.ingresos = (c.ingresos || 0) + (valor != null ? valor : unidades * producto.precio);
  if (bolsasLibres(c) < 1) c.estado = "VENDIDO";
}

/* ---------- contacto: WhatsApp si hay número, si no correo ---------- */
function contactoURL(texto, asunto) {
  if (CONFIG.whatsapp) return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
  return `mailto:${CONFIG.correo}?subject=${encodeURIComponent(asunto || CONFIG.marca)}&body=${encodeURIComponent(texto)}`;
}
const canalContacto = () => (CONFIG.whatsapp ? "WhatsApp" : (UI.lang === "en" ? "email" : "correo"));
/* Manda el registro al formulario externo si existe. Sin él, el registro solo sale si la persona
   envía el WhatsApp o el correo que le abrimos: por eso ese paso siempre queda a la vista. */
function enviarAviso(tipo, datos) {
  const cuerpo = { tipo, ...datos, pagina: location.href, idioma: UI.lang };
  /* texto plano: así el navegador no pide permiso previo (CORS) y Apps Script lo recibe */
  if (CONFIG.registro) return fetch(CONFIG.registro, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cuerpo) })
    .then((r) => r.json()).then((j) => !!(j && j.ok)).catch(() => false);
  if (!CONFIG.formulario) return Promise.resolve(false);
  return fetch(CONFIG.formulario, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ tipo, ...datos, pagina: location.href }) }).then((r) => r.ok).catch(() => false);
}
const demo = () => { try { return /[?&]demo/.test(location.search); } catch { return false; } };

/* ---------- modal y avisos ---------- */
function modal(title, body, cls = "") {
  const d = $("#dlg"); d.className = cls;
  $("#dlg-title").innerHTML = title; $("#dlg-body").innerHTML = body;
  d.querySelector(".dlg-body").scrollTop = 0;
  if (!d.open) d.showModal();
}
const closeModal = () => $("#dlg").open && $("#dlg").close();

function toast(msg, { label, act, type } = {}) {
  const el = document.createElement("div");
  el.className = "toast " + (type || "");
  el.innerHTML = `<span class="t-ico"></span><span>${msg}</span>`;
  const kill = () => { el.classList.add("out"); setTimeout(() => el.remove(), 300); };
  if (label) { const b = document.createElement("button"); b.className = "tbtn"; b.textContent = label; b.onclick = () => { act(); kill(); }; el.append(b); }
  const caja = $("#toasts");
  caja.append(el);
  /* como popover queda encima de cualquier ventana abierta, no borroso detrás de ella */
  if (caja.showPopover) { caja.popover = "manual"; if (caja.matches(":popover-open")) caja.hidePopover(); caja.showPopover(); }
  setTimeout(kill, label ? 7000 : 4200);
}
function later(ms, fn) { setTimeout(() => { if (fn() !== false) { save(); softRefresh(); } }, ms); }
