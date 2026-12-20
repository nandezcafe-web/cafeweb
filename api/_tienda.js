/* Lo que comparten api/pago.js y api/wompi.js: el catálogo con los precios de
   verdad, la cuenta del pedido, los datos del comprador y la conversación con la
   hoja (Apps Script). El navegador nunca dice cuánto cuesta algo: aquí se vuelve
   a calcular con lo que publicó tools/build.js. El guion bajo del nombre hace
   que Vercel no lo publique como ruta. */
import { readFile } from "node:fs/promises";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import path from "node:path";

const RUTA_CATALOGO = path.join(process.cwd(), "prototipo", "data", "catalogo.json");

/* El catálogo que publica tools/build.js. En Vercel se lee del disco (vercel.json
   lo incluye en la función); si no está, se pide a la misma página. */
export async function catalogo(req) {
  try {
    return JSON.parse(await readFile(RUTA_CATALOGO, "utf8"));
  } catch {
    const host = req?.headers?.["x-forwarded-host"] || req?.headers?.host;
    if (!host) throw new Error("sin catálogo");
    const r = await fetch(`https://${host}/data/catalogo.json`);
    if (!r.ok) throw new Error("sin catálogo");
    return r.json();
  }
}

export const sha256 = (s) => createHash("sha256").update(String(s), "utf8").digest("hex");
/* comparar firmas sin dar pistas por el tiempo que tarda */
export function iguales(a, b) {
  const x = Buffer.from(String(a || "").toLowerCase()), y = Buffer.from(String(b || "").toLowerCase());
  return x.length > 0 && x.length === y.length && timingSafeEqual(x, y);
}
export function leerCuerpo(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { return {}; }
}

/* Número de pedido: fecha y seis letras al azar, para que no se pueda adivinar */
export function numeroPedido(ahora = new Date()) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = randomBytes(6);
  const mmdd = String(ahora.getMonth() + 1).padStart(2, "0") + String(ahora.getDate()).padStart(2, "0");
  return `NDZ-${mmdd}-` + [...b].map((x) => abc[x % abc.length]).join("");
}

const gramos = (g) => (g >= 1000 ? g / 1000 + " kg" : g + " g");
/* Un café en preventa se cobra aunque no tenga bolsas: se despacha el día de
   `entrega`. Vale hasta el final del día de `cierre` (hora de Colombia), aunque el
   catálogo no se haya vuelto a publicar. Igual que en la página, deja de serlo
   apenas el café tiene bolsas: desde ahí se vende de lo que hay. */
export const enPreventa = (p, ahora = new Date()) =>
  !!(p && p.preventa && !(p.variantes || []).some((v) => Number(v.stock) > 0)
    && (!p.cierre || new Date(p.cierre + "T23:59:59-05:00") >= ahora));
const fechaCorta = (iso) => new Date(iso + "T12:00:00-05:00").toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric", timeZone: "America/Bogota" });
/* Más que esto en un solo pedido es más probable un error (o alguien apartando
   todo el inventario) que una compra: se le pide escribir por WhatsApp. */
export const MAX_BOLSAS = 30;

/* La cuenta del pedido con los precios del catálogo. Es la misma cuenta que hace
   el carrito (prototipo/js/shop.js): envío según el subtotal antes del bono, el
   bono redondeado al peso, y el IVA que ya va dentro del precio. */
export function cotizar(cat, items, pctBono = 0) {
  if (!Array.isArray(items) || !items.length || items.length > 20) return { error: "carrito" };
  const lineas = [];
  for (const it of items) {
    const p = (cat.productos || []).find((x) => x.id === it?.id);
    const v = p && (p.variantes || []).find((x) => x.g === Number(it.g));
    const n = Number(it?.n);
    if (!p || !v) return { error: "producto", id: it?.id };
    if (p.proximamente || !(v.precio > 0)) return { error: "no-disponible", id: p.id };
    if (!Number.isInteger(n) || n < 1) return { error: "cantidad", id: p.id };
    /* Molido solo donde se ofrece: el navegador lo pide, pero aquí se decide.
       No cambia el precio ni la bolsa que se aparta, solo cómo se despacha. */
    const mol = !!(it?.molido && p.muele);
    const ya = lineas.find((l) => l.id === p.id && l.g === v.g && !!l.molido === mol);
    /* En preventa: el precio de preventa si lo hay, y lo que se aparta es el cupo
       (0 = sin tope), no unas bolsas que todavía no existen. */
    const pre = enPreventa(p);
    if (ya) ya.n += n;
    else lineas.push({ id: p.id, g: v.g, n, precio: pre && p.preventaPrecio > 0 ? p.preventaPrecio : v.precio,
      stock: pre ? Number(p.cupo) || 0 : Number(v.stock) || 0,
      nombre: `${p.nombre?.es || p.id} ${gramos(v.g)}`,
      forma: (mol ? "Molido" : p.sale?.es || "") + (pre ? " · preventa, sale el " + fechaCorta(p.entrega || p.cierre) : ""),
      ...(mol ? { molido: true } : {}), ...(pre ? { preventa: true } : {}) });
  }
  if (lineas.reduce((s, l) => s + l.n, 0) > MAX_BOLSAS) return { error: "cantidad" };
  const subtotal = lineas.reduce((s, l) => s + l.precio * l.n, 0);
  const pct = Math.min(Math.max(Number(pctBono) || 0, 0), 50);
  const descuento = Math.round((subtotal * pct) / 100);
  const envio = subtotal >= cat.envio.gratisDesde ? 0 : cat.envio.costo;
  const iva = cat.iva ? Math.round(((subtotal - descuento) * cat.iva) / (100 + cat.iva)) : 0;
  return { lineas, subtotal, descuento, envio, total: subtotal - descuento + envio, iva };
}

/* La primera caja de una suscripción, con el precio del plan que publica tools/build.js.
   Va a la hoja como un pedido de una sola línea sin gramos (g: 0): la finca del mes la
   escoge Nandez al empacar, así que la hoja no descuenta bolsas sola. El id lleva el
   plan completo ("SUB:cosecha:kit:mes:media-fina") para que pago_ en Codigo.gs pueda
   anotar al suscriptor. El envío va incluido y los bonos no aplican. */
const MOLIENDAS = { grano: "en grano", extrafina: "molienda extrafina", fina: "molienda fina", "media-fina": "molienda media fina",
  media: "molienda media", gruesa: "molienda gruesa", extragruesa: "molienda extragruesa" };
export function cotizarPlan(cat, s) {
  const p = (cat.planes || []).find((x) => x.id === s?.plan), mol = Object.hasOwn(MOLIENDAS, s?.molienda) ? s.molienda : "";
  if (!p) return { error: "producto", id: String(s?.plan || "").slice(0, 30) };
  if (!mol) return { error: "molienda" };
  const kit = !p.plano && s.kit === true, seis = !p.plano && s.seis === true;
  const total = kit ? (seis ? p.seisKit : p.inscripcion) : seis ? p.seisSinKit : p.mes;
  if (!(total > 0)) return { error: "no-disponible", id: p.id };
  /* El kit es equipo y puede llevar otra tarifa de IVA: con kit no se anuncia una cifra
     que no se ha confirmado (el panel lo avisa al hacer la factura). */
  const iva = cat.iva && !kit ? Math.round((total * cat.iva) / (100 + cat.iva)) : 0;
  return { subtotal: total, descuento: 0, envio: 0, total, iva, suscripcion: { plan: p.id, kit, seis, molienda: mol },
    lineas: [{ id: ["SUB", p.id, kit ? "kit" : "solo", seis ? "6" : "mes", mol].join(":"), g: 0, n: 1, precio: total, stock: 0,
      nombre: `Suscripción ${p.nombre.es}${kit ? " con " + p.kit.es : ""}`,
      forma: `${seis ? "6 envíos por adelantado" : "mes a mes, primera caja"} · ${MOLIENDAS[mol]}` }] };
}

/* Los datos del comprador, revisados otra vez aquí: el navegador también los
   revisa, pero lo que llega al servidor puede venir de cualquier parte. */
export function comprador(c = {}) {
  const t = (v, n) => String(v ?? "").trim().replace(/\s+/g, " ").slice(0, n);
  const d = { nombre: t(c.nombre, 60), apellidos: t(c.apellidos, 60), documento: t(c.documento, 20), tel: t(c.tel, 20),
    direccion: t(c.direccion, 120), detalle: t(c.detalle, 120), ciudad: t(c.ciudad, 60),
    departamento: t(c.departamento, 40), correo: t(c.correo, 120).toLowerCase() };
  if (!d.nombre || !d.apellidos) return { error: "nombre" };
  if (d.documento.replace(/\D/g, "").length < 5) return { error: "documento" };
  if (d.tel.replace(/\D/g, "").length < 7) return { error: "tel" };
  if (!d.direccion || !d.ciudad || !d.departamento) return { error: "direccion" };
  /* con pago en línea el correo es obligatorio: ahí llega la constancia del pago */
  if (!/^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}$/.test(d.correo)) return { error: "correo" };
  return { d };
}

/* La hoja de Google (tools/correos/Codigo.gs). Va como texto plano, igual que
   desde la página: Apps Script lo recibe sin pedir permiso previo. */
export async function hoja(registro, cuerpo) {
  const r = await fetch(registro, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(cuerpo), redirect: "follow" });
  return r.json();
}
export async function hojaGet(registro, params) {
  const r = await fetch(registro + "?" + new URLSearchParams(params).toString(), { redirect: "follow" });
  return r.json();
}
export const registroDe = (cat) => process.env.REGISTRO_URL || cat.registro || "";

/* Abre un pedido para cobrar dentro de la página, con la pasarela que sea (`canal`:
   "wompi" o "mercadopago"): revisa al comprador y el bono, vuelve a hacer la cuenta
   con los precios del catálogo y aparta las bolsas en la hoja, todo o nada. Devuelve
   { ok: false, status, cuerpo } para responder tal cual, o { ok: true, id, q, bono }. */
export async function abrirPedido(req, b, canal) {
  const falla = (status, cuerpo) => ({ ok: false, status, cuerpo: { ok: false, ...cuerpo } });
  try {
    const cat = await catalogo(req), registro = registroDe(cat);
    if (!registro) return falla(503, { error: "sin-hoja" });
    const c = comprador(b.comprador);
    if (c.error) return falla(400, { error: c.error });

    let pct = 0, bono = "";
    if (b.bono && !b.suscripcion) {
      const v = await hojaGet(registro, { accion: "bono", codigo: String(b.bono).trim().toUpperCase().slice(0, 20) });
      if (!v.ok) return falla(400, { error: "bono", motivo: v.error || "no" });
      pct = Number(v.pct) || 0; bono = v.codigo;
    }
    const q = b.suscripcion ? cotizarPlan(cat, b.suscripcion) : cotizar(cat, b.items, pct);
    if (q.error) return falla(400, q);

    /* Si la persona reintenta, la reserva anterior que no pagó se suelta primero.
       La hoja solo la cancela si sigue sin pagar y es de una pasarela. */
    if (b.reemplaza && process.env.NANDEZ_CLAVE)
      await hoja(registro, { accion: "pedido", clave: process.env.NANDEZ_CLAVE, id: String(b.reemplaza).slice(0, 40),
        estado: "cancelado", soloReserva: true }).catch(() => null);

    const id = numeroPedido(), idioma = b.idioma === "en" ? "en" : "es";
    const r = await hoja(registro, { tipo: "pedido", id, canal, idioma,
      nombre: `${c.d.nombre} ${c.d.apellidos}`, documento: c.d.documento, tel: c.d.tel, correo: c.d.correo,
      direccion: c.d.direccion, detalle: c.d.detalle, ciudad: c.d.ciudad, departamento: c.d.departamento,
      items: q.lineas, subtotal: q.subtotal, descuento: q.descuento, bono, envio: q.envio, total: q.total, iva: q.iva });
    if (!r || !r.ok) return falla(502, { error: "hoja" });
    /* Con pasarela es todo o nada: si falta una bolsa, la hoja no aparta ninguna */
    if (r.faltan && r.faltan.length) return falla(409, { error: "agotado", faltan: r.faltan });
    return { ok: true, id: r.pedido, q, c: c.d, bono, idioma };
  } catch {
    return falla(502, { error: "hoja" });
  }
}
