// Conversión de importes a letras en castellano (mayúsculas), para contratos.
// 960      -> "NOVECIENTOS SESENTA EUROS"
// 1250.5   -> "MIL DOSCIENTOS CINCUENTA EUROS CON CINCUENTA CÉNTIMOS"

const UNIDADES = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
const ESPECIALES: Record<number, string> = {
  10: 'DIEZ', 11: 'ONCE', 12: 'DOCE', 13: 'TRECE', 14: 'CATORCE', 15: 'QUINCE',
  16: 'DIECISÉIS', 17: 'DIECISIETE', 18: 'DIECIOCHO', 19: 'DIECINUEVE',
  20: 'VEINTE', 21: 'VEINTIUNO', 22: 'VEINTIDÓS', 23: 'VEINTITRÉS', 24: 'VEINTICUATRO',
  25: 'VEINTICINCO', 26: 'VEINTISÉIS', 27: 'VEINTISIETE', 28: 'VEINTIOCHO', 29: 'VEINTINUEVE',
};
const DECENAS = ['', '', '', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
const CENTENAS = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS',
  'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

function decenas(n: number): string {
  if (n < 10) return UNIDADES[n];
  if (n < 30) return ESPECIALES[n];
  const d = Math.floor(n / 10), u = n % 10;
  return u ? `${DECENAS[d]} Y ${UNIDADES[u]}` : DECENAS[d];
}

function centenas(n: number): string {
  if (n === 100) return 'CIEN';
  const c = Math.floor(n / 100), r = n % 100;
  return [CENTENAS[c], decenas(r)].filter(Boolean).join(' ');
}

/** Entero (0..999.999.999) a letras. `apocope` convierte "UNO" final en "UN" (UN EURO, VEINTIÚN EUROS). */
export function enteroALetras(n: number, apocope = true): string {
  n = Math.floor(Math.abs(n));
  if (n === 0) return 'CERO';
  const millones = Math.floor(n / 1_000_000);
  const miles = Math.floor((n % 1_000_000) / 1000);
  const resto = n % 1000;
  const partes: string[] = [];
  if (millones) partes.push(millones === 1 ? 'UN MILLÓN' : `${enteroALetras(millones)} MILLONES`);
  if (miles) partes.push(miles === 1 ? 'MIL' : `${enteroALetras(miles)} MIL`);
  if (resto) partes.push(centenas(resto));
  let txt = partes.join(' ');
  if (apocope) {
    txt = txt.replace(/VEINTIUNO$/, 'VEINTIÚN').replace(/UNO$/, 'UN');
  }
  return txt;
}

/** Importe en euros a letras: "NOVECIENTOS SESENTA EUROS [CON X CÉNTIMOS]". */
export function eurosALetras(importe: number): string {
  const total = Math.round(Math.abs(importe) * 100);
  const euros = Math.floor(total / 100);
  const cent = total % 100;
  const de = euros > 0 && euros % 1_000_000 === 0 ? 'DE ' : '';
  let txt = `${enteroALetras(euros)} ${de}${euros === 1 ? 'EURO' : 'EUROS'}`;
  if (cent) txt += ` CON ${enteroALetras(cent)} ${cent === 1 ? 'CÉNTIMO' : 'CÉNTIMOS'}`;
  return txt;
}

/** 960 -> "960,00" ; 1250.5 -> "1.250,50" */
export function formatoImporte(importe: number): string {
  const [ent, dec] = Math.abs(importe).toFixed(2).split('.');
  const conPuntos = ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${importe < 0 ? '-' : ''}${conPuntos},${dec}`;
}
