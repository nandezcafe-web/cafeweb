/* ============================================================
   SUSCRIPCIONES DE PRUEBA · node tools/pruebas/suscripcion.mjs
   Cada plan, con kit y sin él, mes a mes y por 6 envíos: que se cobre lo que dice
   la página, que el pedido quede pagado y que el suscriptor entre activo a la hoja.
   Corre api/pago.js, api/wompi.js y Codigo.gs de verdad; Wompi, Sheets y Gmail simulados.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { RAIZ, hojaSimulada, conectar, api, llamar, WOMPI, navegador } from "./simulador.mjs";

process.chdir(RAIZ);
const cat = JSON.parse(fs.readFileSync(path.join(RAIZ, "prototipo/data/catalogo.json"), "utf8"));
const { gs, props, correos, H } = hojaSimulada(cat);
conectar({ gs, props });
const { pago, wompi } = await api(), nav = navegador();
let bien = 0, mal = 0;
const ok = (c, txt) => { if (c) bien++; else { mal++; console.log("✗ " + txt); } };
const comprador = (i) => ({ nombre: "Ana", apellidos: "Prueba", documento: "1090123456", tel: "3001234567",
  direccion: "Calle 1 # 2-3", ciudad: "Cúcuta", departamento: "Norte de Santander", correo: `sub${i}@prueba.local` });
const pedir = (suscripcion, i = 0, mas = {}) => llamar(pago, { suscripcion, comprador: comprador(i), idioma: "es", llavePublica: "pub_test_x", ...mas });
const stock = () => JSON.stringify(H("Stock"));

let i = 0;
for (const p of cat.planes) for (const kit of p.inscripcion > 0 ? [true, false] : [false]) for (const seis of p.plano ? [false] : [true, false]) {
  i++;
  const que = `${p.id}${kit ? " con kit" : ""}${seis ? " × 6" : ""}`, antes = stock(), nc = correos.length;
  const esperado = kit ? (seis ? p.seisKit : p.inscripcion) : seis ? p.seisSinKit : p.mes;
  const j = await pedir({ plan: p.id, kit, seis, molienda: "media-fina" }, i);
  ok(j.codigo === 200 && j.total === esperado && j.amountInCents === esperado * 100 && j.envio === 0, `${que}: cobra ${j.total}, debía ${esperado}`);
  const subs = () => H("Suscripciones").filter((f) => f[0] === `sub${i}@prueba.local`);
  ok(!subs().length, `${que}: entró activa sin pagar`);
  const c = WOMPI.cobrar(j, "card:4242424242424242");
  ok(c.transaction?.status === "APPROVED", `${que}: Wompi no aceptó el cobro (${c.error})`);
  await llamar(wompi, WOMPI.aviso(c.transaction)); await llamar(wompi, WOMPI.aviso(c.transaction));   // Wompi repite el aviso
  const f = H("Pedidos").find((x) => x[0] === j.reference), s = subs();
  ok(f[2] === "pagado" && f[11] === esperado, `${que}: el pedido quedó «${f[2]}»`);
  ok(s.length === 1 && s[0][1] === p.id && s[0][2] === (kit ? "sí" : "no") && s[0][3] === (seis ? "6 envíos" : "mes a mes")
    && s[0][5] === "media-fina" && s[0][8] === "activa" && s[0][11] === 1 && s[0][9] > new Date(), `${que}: suscriptor mal anotado ${JSON.stringify(s)}`);
  ok(correos.length === nc + 2, `${que}: salieron ${correos.length - nc} correos y debían ser 2`);
  ok(stock() === antes, `${que}: movió el stock`);
  const fac = nav.textoFactura({ nombre: "Ana", items: JSON.parse(f[23]), subtotal: f[8], descuento: 0, envio: 0, total: f[11] });
  ok(fac.cuadra && /lleva kit/.test(fac.texto) === kit, `${que}: la factura no cuadra`);
}

/* con los kits apagados (CONFIG.kits) nadie puede pagar uno, aunque lo pida a mano */
for (const p of cat.planes.filter((x) => !x.plano && !x.inscripcion)) for (const seis of [true, false])
  ok((await pedir({ plan: p.id, kit: true, seis, molienda: "media" })).codigo === 400, `${p.id}: cobró un kit que no se vende`);

/* lo que no debe pasar */
const ped = H("Pedidos").length;
ok((await pedir({ plan: "regalado", molienda: "media" })).codigo === 400, "aceptó un plan que no existe");
ok((await pedir({ plan: "semilla", molienda: "constructor" })).codigo === 400, "aceptó una molienda que no existe");
ok(H("Pedidos").length === ped, "un cobro rechazado dejó pedido");
const b = await pedir({ plan: "barista", kit: true, seis: true, molienda: "grano", precio: 1, total: 1 });
ok(b.total === 240000, "Barista aceptó kit, seis envíos o un precio del navegador");
const r = await pedir({ plan: "semilla", kit: false, seis: false, molienda: "fina" }, 99);
await llamar(wompi, WOMPI.aviso(WOMPI.cobrar(r, "card:4111111111111111").transaction));
ok(!H("Suscripciones").some((f) => f[0] === "sub99@prueba.local"), "un pago rechazado dejó suscriptor");

console.log(`Suscripciones: ${bien} bien, ${mal} mal (${i} combinaciones)`);
process.exit(mal ? 1 : 0);
